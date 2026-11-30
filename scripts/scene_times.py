"""Find each scene's start time by locating its anchor phrase in the voiceover transcript.
Usage: python3 scripts/scene_times.py videos/<video>/scenes.json public/voiceover.words.json
Writes start/end (seconds) back into scenes.json. Scenes run until the next scene starts."""
import json, re, sys

NUM = {"one": "1", "two": "2", "three": "3", "eight": "8", "eleven": "11", "twenty": "20"}

def norm(text):
    text = text.lower().replace("’", "'")
    text = text.replace("forty-one", "41").replace("-", " ")
    toks = re.findall(r"[a-z0-9']+", text)
    return [NUM.get(t, t).strip("'") for t in toks if t.strip("'")]

scenes_path, words_path = sys.argv[1], sys.argv[2]
data = json.load(open(scenes_path))
words = json.load(open(words_path))
heard, times = [], []
for w in words:
    for t in norm(w["word"]):
        heard.append(t); times.append(w["start"])

pos, missing = 0, []
for s in data["scenes"]:
    a = norm(s["anchor"])
    hit = next((i for i in range(pos, len(heard) - len(a) + 1) if heard[i:i + len(a)] == a), None)
    if hit is None:
        missing.append(s["id"]); continue
    s["start"] = 0.0 if s["id"] == 1 else round(times[hit] - 0.15, 2)  # cut slightly before the word
    pos = hit + 1

if missing:
    sys.exit(f"Anchors not found for scenes: {missing}")
total = words[-1]["end"] + 1.0
for cur, nxt in zip(data["scenes"], data["scenes"][1:] + [None]):
    cur["end"] = nxt["start"] if nxt else round(total, 2)
json.dump(data, open(scenes_path, "w"), indent=2, ensure_ascii=False)
lens = [s["end"] - s["start"] for s in data["scenes"]]
print(f"{len(lens)} scenes · shortest {min(lens):.1f}s · longest {max(lens):.1f}s · avg {sum(lens)/len(lens):.1f}s")
for s in data["scenes"]:
    print(f"{s['id']:3d} {s['start']:6.1f}-{s['end']:6.1f} ({s['end']-s['start']:4.1f}s) {s['anchor']}")
