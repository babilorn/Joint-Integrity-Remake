---
name: industrial-training-hybrid
description: Build 16:9 1080p Hybrid (2D Motion Graphics + embedded 3D CAD/PBR viewports) industrial training videos in Remotion + Three.js, combining crisp 2D checklists/forms/ISO drawings, bundled offline Thai/Mono fonts, and an animated vector presenter with live 3D hardware viewports (exploded views, sequential zone highlights, macro measurement tools). Use when the user wants the best of both 2D readability and 3D equipment realism (วิดีโอเทรนนิ่งแบบผสม 2D+3D, Hybrid training video).
---

# Industrial Training Video — Hybrid 2D + 3D Edition (Remotion + Three.js)

Combine the readability of 2D Motion Graphics (light blueprint grid, crisp tables, checklists, ISO drawings, vector presenter, tolerance formulas) with framed live 3D PBR hardware viewports (`<ThreeCanvas>`) for mechanical clarity.

> See `Skills/industrial-training-pipeline/SKILL.md` for the full end-to-end workflow and `brand.json` for exact colors, typography, and audio targets.

## Layout Architecture

1. **Opener:** Full-screen dark 3D Hero Orbit of the primary assembly (`WeldNeckFlange3D` + gasket + bolts) with a left-side gradient title overlay and standard badge (`ASME PCC-1`).
2. **Document & Procedure Scenes:** Light blueprint canvas (`#F4F6F9` + 48px `#E2E8F0` grid) split into:
   - **Left column (`560px`):** Framed dark-studio `<Viewport3DCard>` showing live 3D hardware action (e.g., Spade insertion, 3D Exploded BOM, or sequential 6-zone emissive glow) + optional compact presenter callout strip (`EngineerAvatar`).
   - **Right column (`1fr`):** Crisp 2D vector document/form card (`IsolationSheetCard`, `IsoDrawingCard`, or synced 6-item Check Sheet) with progressive highlights.
3. **Measurement / Tolerance Dashboards:**
   - **Left column (`520px`):** Target header + criterion card + live numerical readout / formula (`|G_max − G_min| ≤ 0.8 mm`).
   - **Right column (`1fr`):** Top = zoomed 2D inspection record row (`InspectionRowCard` with pulsing dashed highlight and `✓ PASSED` stamp); Bottom = wide framed 3D Macro viewport (`1268×480`) showing 3D measurement tools (Steel Ruler on OD step + 4×90° probes, or Taper Gauge + live parallel alignment).

## Pipeline & Guardrails

- **Voiceover & Timing:** Reuse `generate_gemini_tts.py` (**Gemini 3.8 Flash TTS** `gemini-3.8-flash-tts` via `google-genai` `v1beta` Interactions API, FFmpeg `-16 LUFS` loudnorm, `audio_gemini/timings.json`).
- **Fonts & Brand:** Load bundled offline fonts from `assets/fonts/` (`NotoSansThai-Regular.ttf`, `JetBrainsMono-Regular.ttf`, `JetBrainsMono-Bold.ttf`) and follow `brand.json` (`lineHeight >= 1.45` and `padding >= 4px` for Thai text).
- **3D Guardrails:** Follow `Skills/industrial-training-3d/SKILL.md` (`@react-three/fiber@8.17.10` for React 18, exact `@remotion/three` match, deterministic `<CameraRig>`, bore z-fighting clearance).
- **Sound Mix, Approval Gate & QA:** Apply the **Clean Industrial Training Mix** (`Skills/real-sound/SKILL.md` + `Skills/earshot/SKILL.md`), visually inspect 3 representative Hybrid stills (`npx remotion still`), **present the Storyboard + preview stills to the user and wait for explicit approval ("เรนเดอร์") before running the full 1080p render** (`--codec=h264 --crf=18 --audio-codec=aac --audio-bitrate=192k`), and pass **Earshot `measure`** (`-16.0 ± 0.5 LUFS`, `≤ -1.5 dBTP`, `0 clipped`).
