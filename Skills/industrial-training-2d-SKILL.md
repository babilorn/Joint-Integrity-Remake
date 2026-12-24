---
name: industrial-training-2d
description: Build modern 16:9 1080p 2D Motion Graphics industrial/engineering training videos in Remotion with animated SVG technical diagrams, an animated vector presenter, Thai/English TTS narration, and synced subtitles. Use when remaking or creating 2D technical explainers, SOP/safety training, ASME/ISO procedure videos, or slide-based engineering walkthroughs (วิดีโอเทรนนิ่ง 2D, รีเมคคลิปอบรมอุตสาหกรรมแบบ 2D).
---

# Industrial Training Video — 2D Motion Graphics (Remotion)

Produce crisp 16:9 1080p (30 fps) technical training videos featuring a clean blueprint-grid canvas, an animated 2D vector engineer presenter, interactive SVG engineering diagrams, progressive checklists, normalized Thai/English voiceover, and lower-third subtitles.

## Workflow

1. **Extract & structure content**
   - When remaking a source video (e.g., YouTube), extract the verbatim transcript and slide-by-slide visual inventory first; correct ASR errors on technical/standard terms (e.g., ASME PCC-1, Flange, Class Rating, Isolation Blind).
   - Write `script.json` with `scenes[]`: `{ id, title, narration, subtitle }`. Keep each scene focused on one document, step, or inspection criterion.
   - **Done when:** every technical number, tolerance, and standard citation in `script.json` is verified against the source.

2. **Generate & normalize voiceover**
   - Synthesize per-scene audio into `public/audio/<scene_id>.mp3` via a UTF-8 Python script (`generate_gemini_tts.py`, avoid passing Thai strings inline through PowerShell).
   - **Primary engine (Recommended):** Use **Gemini 3.8 Flash TTS** (`gemini-3.8-flash-tts`) via the official `google-genai` SDK (`>= 3.8.0`, `http_options={"api_version": "v1beta"}`) with `client.interactions.create(...)`, `response_format={"type": "audio"}`, `speech_metadata` style annotation (e.g., warm, authoritative Thai industrial training instructor), and `generation_config={"speech_config": [{"voice": "Kore"}]}` (female) or `"Charon"` / `"Puck"` (male). Requires `GEMINI_API_KEY`.
   - **Optional offline/free fallback:** `edge-tts` (`th-TH-PremwadeeNeural` female / `th-TH-NiwatNeural` male) or `gTTS(lang="th")` only if `GEMINI_API_KEY` is unavailable.
   - Trim outer dead air (`silenceremove`) and normalize every clip with FFmpeg: `-af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 -ac 2 -b:a 192k`.
   - Measure exact audio duration via `ffprobe`, add `1.2s` padding (`1.8s` on final scene), and write frame counts (`round((dur + pad) * 30)`) into `src/timings.json`.
   - **Done when:** every scene in `src/timings.json` has a non-empty normalized MP3 and exact `durationInFrames`.

3. **Build Remotion 2D composition**
   - **Typography:** Load `Noto Sans Thai`, `Inter`, and `JetBrains Mono` (for specs, tolerances, and document codes).
   - **Palette:** Light blueprint grid (`#F4F6F9` + `#E2E8F0` 48px grid), deep industrial navy (`#0B132B` / `#1E293B`) headers & dark intro, safety orange (`#F97316`) active callouts, steel blue (`#0284C7` / `#38BDF8`) piping accents, emerald (`#10B981`) pass badges, amber (`#F59E0B`) mismatch warnings.
   - **Layout patterns:**
     - *Opener:* Dark navy blueprint grid + slow-rotating CAD schematic watermark + bold title & standard badge.
     - *Document / Procedure scenes:* Left column = progressive numbered checklist + animated vector presenter SVG (subtle breathing, eye blink, gesturing arm); Right column = vector-rebuilt document/form card or animated SVG diagram with progressive highlights.
     - *Inspection / Criteria dashboard:* Left column = criterion cards with bold tolerance pills (`≤ 1.5 mm`, `≤ 0.8 mm`); Right column = zoomed inspection record row (pulsing dashed highlight + `✓ PASSED` stamp) stacked over animated SVG measurement diagrams.
   - Wrap each scene in `<Sequence>` with `<Audio src={staticFile(scene.audioFile)} />` offset by `8` frames (`~0.25s`) and a crisp lower-third subtitle pill.
   - **Done when:** `npx tsc --noEmit` exits 0 with zero errors.

4. **Visual QA & render**
   - Render 3–4 representative stills first (`npx remotion still src/index.ts <CompId> out/previews/<name>.png --frame=<N>`) and inspect every still visually for text clipping, line overlap behind labels, and Thai font rendering. Fix any issues before full render.
   - Render final 1080p MP4:
     ```sh
     npx remotion render src/index.ts <CompId> out/<name>.mp4 --codec=h264 --crf=18 --audio-codec=aac --audio-bitrate=192k
     ```
   - **Done when:** final MP4 exists, streams verify as `1920x1080` 30fps H.264 + 48kHz stereo AAC, and a final-scene frame is visually verified.

## Reference Template

Working reference implementation: `C:\Users\PC\.gemini\antigravity\scratch\joint-integrity-remake` (`JointIntegrityPilot` composition, `EngineerAvatar.tsx`, `DocumentsBoard.tsx`, `AlignmentDiagrams.tsx`, `generate_tts.py`).
