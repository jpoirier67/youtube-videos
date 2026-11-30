"""Transcribe a voiceover with WhisperX: exact timing of every word.
Usage: .venv-whisperx/bin/python scripts/transcribe.py public/voiceover.wav [--model large-v3] [--language en]
Writes <name>.words.json (seconds) and <name>.captions.json (Remotion Caption[], ms) next to the audio."""
import argparse, json, math, os
from pathlib import Path
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")  # plain HTTPS downloads (fits the network allowlist)
import whisperx

p = argparse.ArgumentParser()
p.add_argument("audio")
p.add_argument("--model", default="small", help="tiny/base/small/medium/large-v3")
p.add_argument("--language", default=None, help="e.g. en, fr (auto if omitted)")
p.add_argument("--device", default="cpu")
a = p.parse_args()

audio = whisperx.load_audio(a.audio)
ctype = "float16" if a.device == "cuda" else "int8"
model = whisperx.load_model(a.model, a.device, compute_type=ctype, language=a.language)
res = model.transcribe(audio, batch_size=8)
lang = res["language"]
try:
    am, meta = whisperx.load_align_model(language_code=lang, device=a.device)
except Exception:  # fall back to a Hugging Face aligner for English
    if lang != "en": raise
    am, meta = whisperx.load_align_model(language_code=lang, device=a.device, model_name="facebook/wav2vec2-base-960h")
al = whisperx.align(res["segments"], am, meta, audio, a.device, return_char_alignments=False)

words = []
for w in al["word_segments"]:
    if "start" not in w: continue  # numbers/symbols the aligner couldn't place
    s = w.get("score")
    s = None if s is None or math.isnan(s) else round(s, 3)
    words.append({"word": w["word"], "start": round(w["start"], 3), "end": round(w["end"], 3), "score": s})
caps = [{"text": (" " if i else "") + w["word"], "startMs": round(w["start"] * 1000), "endMs": round(w["end"] * 1000),
         "timestampMs": round((w["start"] + w["end"]) * 500), "confidence": w["score"]} for i, w in enumerate(words)]

stem = Path(a.audio).with_suffix("")
Path(f"{stem}.words.json").write_text(json.dumps(words, indent=2, ensure_ascii=False))
Path(f"{stem}.captions.json").write_text(json.dumps(caps, indent=2, ensure_ascii=False))
print(f"Language: {lang} | {len(words)} words")
for w in words: print(f"{w['start']:7.3f} -> {w['end']:7.3f}  {w['word']}")
print(f"Saved {stem}.words.json and {stem}.captions.json")
