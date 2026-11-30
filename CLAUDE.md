# YouTube video workspace

- **Remotion** (React video framework) project in this folder. Preview: `npm run dev`. Render: `npx remotion render`.
- Official **Remotion skills** live in `.agents/skills` (linked to `.claude/skills`). Load `remotion-best-practices` before writing video code; use `remotion-captions` for word-timed captions.
- **WhisperX** lives in its own Python 3.12 env: `.venv-whisperx` (CPU, no GPU here).
- Transcribe a voiceover (put audio in `public/`):
  `.venv-whisperx/bin/python scripts/transcribe.py public/voiceover.wav --language en --model small`
  → writes `voiceover.words.json` (seconds) and `voiceover.captions.json` (Remotion `Caption[]`, ms).
  Use `--model large-v3` for best accuracy (slower).
- FFmpeg is installed system-wide.
- Clean + join voiceover takes (removes ElevenLabs 50 Hz hum/hiss, normalizes to -14 LUFS, keeps timing exact):
  `scripts/clean_voiceover.sh public/voiceover.mp3 take1.mp3 take2.mp3`
- ElevenLabs speech prompts max 5,000 characters: split long scripts at a section break.
- Shorts (9:16) are compositions `Short-*` in `src/Root.tsx`. Remotion drops audio when a Short starts deep into the voiceover,
  so after rendering always run: `scripts/mux_short_audio.sh out/<full>.mp4 out/<Short>.mp4 <start-seconds>`.
- Branding: `branding/` (profile picture, banner, channel-setup.md). Banner text is the `Banner` still in `src/branding/Banner.tsx`.
