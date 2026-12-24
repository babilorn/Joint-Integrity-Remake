---
name: industrial-training-hybrid
description: Build 16:9 1080p Hybrid (2D Motion Graphics + embedded 3D CAD/PBR viewports) industrial training videos in Remotion + Three.js, combining crisp 2D checklists/forms/ISO drawings and an animated vector presenter with live 3D hardware viewports (exploded views, sequential zone highlights, macro measurement tools). Use when the user wants the best of both 2D readability and 3D equipment realism (วิดีโอเทรนนิ่งแบบผสม 2D+3D, Hybrid training video).
---

# Industrial Training Video — Hybrid 2D + 3D Edition (Remotion + Three.js)

Combine the readability of 2D Motion Graphics (light blueprint grid, crisp tables, checklists, ISO drawings, vector presenter, tolerance formulas) with framed live 3D PBR hardware viewports (`<ThreeCanvas>`) for mechanical clarity.

## Layout Architecture

1. **Opener:** Full-screen dark 3D Hero Orbit of the primary assembly (`WeldNeckFlange3D` + gasket + bolts) with a left-side gradient title overlay and standard badge (`ASME PCC-1`).
2. **Document & Procedure Scenes:** Light blueprint canvas (`#F4F6F9` + 48px `#E2E8F0` grid) split into:
   - **Left column (`560px`):** Framed dark-studio `<Viewport3DCard>` showing live 3D hardware action (e.g., Spade insertion, 3D Exploded BOM, or sequential 6-zone emissive glow) + optional compact presenter callout strip (`EngineerAvatar`).
   - **Right column (`1fr`):** Crisp 2D vector document/form card (`IsolationSheetCard`, `IsoDrawingCard`, or synced 6-item Check Sheet) with progressive highlights.
3. **Measurement / Tolerance Dashboards:**
   - **Left column (`520px`):** Target header + criterion card + live numerical readout / formula (`|G_max − G_min| ≤ 0.8 mm`).
   - **Right column (`1fr`):** Top = zoomed 2D inspection record row (`InspectionRowCard` with pulsing dashed highlight and `✓ PASSED` stamp); Bottom = wide framed 3D Macro viewport (`1268×480`) showing 3D measurement tools (Steel Ruler on OD step + 4×90° probes, or Taper Gauge + live parallel alignment).

## Pipeline & Guardrails

- Reuse the voiceover/timing pipeline from `industrial-training-2d` (UTF-8 Python TTS with **Gemini 3.8 Flash TTS** `gemini-3.8-flash-tts` via `google-genai` `v1beta` Interactions API, `speech_metadata` instructor style, voice `Kore`/`Charon`; optional `edge-tts` → `gTTS` fallback, FFmpeg `-16 LUFS` loudnorm, `src/timings.json`) and the Three.js PBR/version-pinning guardrails from `industrial-training-3d` (`@react-three/fiber@8.17.10` for React 18, exact `@remotion/three` match, deterministic `<CameraRig>`, bore z-fighting clearance).
- Always render and visually inspect 3 representative Hybrid stills (`npx remotion still`) before running the full 1080p render (`--codec=h264 --crf=18 --audio-codec=aac --audio-bitrate=192k`).

## Reference Template

Working reference implementation: `C:\Users\PC\.gemini\antigravity\scratch\joint-integrity-remake` (`JointIntegrityHybrid` composition in `src/JointIntegrityHybrid.tsx`).
