"""Download generated scene images from saved ElevenLabs run-status JSON files.
Usage: python3 scripts/fetch_scene_images.py videos/<video> status1.json [status2.json ...]
Reads <video>/sessions.txt ("<scene id> <session id>" per line) and saves
<video>/scenes/scene-XX.png. Prints which scenes are still missing or failed."""
import json, re, subprocess, sys
from pathlib import Path

video = Path(sys.argv[1])
by_session = {s: int(i) for i, s in (l.split() for l in (video / "sessions.txt").read_text().split("\n") if l.strip())}
out = video / "scenes"; out.mkdir(exist_ok=True)

status = {}
for f in sys.argv[2:]:
    for g in json.load(open(f)).get("generations", []):
        url = g.get("content_url")
        m = re.search(r"content_generation/([^/]+)/", url or "")
        sess = m.group(1) if m else None
        if sess in by_session:
            status[by_session[sess]] = (g["status"], url)

for scene, (st, url) in sorted(status.items()):
    dest = out / f"scene-{scene:02d}.png"
    if st == "completed" and url and not dest.exists():
        subprocess.run(["curl", "-sfL", "--retry", "3", "-o", str(dest), url], check=False)

have = {int(p.stem.split("-")[1]) for p in out.glob("scene-*.png") if p.stat().st_size > 10000}
missing = sorted(set(by_session.values()) - have)
failed = sorted(s for s, (st, _) in status.items() if st == "failed")
print(f"downloaded {len(have)} / {len(by_session)} · missing {missing} · failed {failed}")
