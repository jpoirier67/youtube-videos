# YouTube video workspace

- **Remotion** (React video framework) project in this folder. Preview: `npm run dev`. Render: `npx remotion render`.
- Official **Remotion skills** live in `.agents/skills` (linked to `.claude/skills`). Load `remotion-best-practices` before writing video code; use `remotion-captions` for word-timed captions.
- **WhisperX** lives in its own Python 3.12 env: `.venv-whisperx` (CPU, no GPU here).
- Transcribe a voiceover (put audio in `public/`):
  `.venv-whisperx/bin/python scripts/transcribe.py public/voiceover.wav --language en --model small`
  → writes `voiceover.words.json` (seconds) and `voiceover.captions.json` (Remotion `Caption[]`, ms).
  Use `--model large-v3` for best accuracy (slower).
- FFmpeg is installed system-wide.
