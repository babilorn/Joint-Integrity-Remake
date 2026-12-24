---
name: industrial-training-3d
description: Build 16:9 1080p 3D CAD/PBR equipment-focused industrial training videos in Remotion + Three.js (@remotion/three, React Three Fiber) with procedural metallic hardware, 3D exploded views, orbital camera rigs, glassmorphic AR/HUD overlays, bundled offline fonts, and synced Gemini 3.8 Flash TTS narration. Use when creating or remaking 3D engineering/mechanical/piping training videos or equipment visualizations (วิดีโอเทรนนิ่ง 3D, โมเดล 3D อุปกรณ์โรงงาน, รีเมคคลิปอบรมแบบ 3D).
---

# Industrial Training Video — 3D CAD / PBR Equipment Edition (Remotion + Three.js)

Produce studio-lit 16:9 1080p (30 fps) 3D technical training videos showcasing procedural PBR metallic equipment (flanges, piping, gaskets, stud bolts & hex nuts, isolation spades, measurement rulers/gauges) with deterministic per-frame camera rigs and translucent AR/HUD cards.

> See `Skills/industrial-training-pipeline/SKILL.md` for the full end-to-end workflow, `brand.json` for colors/fonts/audio targets, and `Skills/storyboard_3d_equipment.md` for the reference shot list.

## Stack & Version Pinning

- Match `@remotion/three` to the exact installed `remotion` version:
  ```sh
  REM_VER=$(node -p "require('./node_modules/remotion/package.json').version")
  npm install "three@^0.169.0" "@types/three@^0.169.0" "@react-three/fiber@8.17.10" "@remotion/three@$REM_VER"
  ```
- Pin `@react-three/fiber@8.x` when using React 18 (R3F v9 requires React 19).

## Workflow

1. **Draft equipment-focused storyboard & audio timings**
   - Map each narration segment to a distinct 3D hardware shot (Hero Orbit, Hardware Action, 3D Exploded BOM View, Sequential Emissive Inspection Glow, Macro Measurement + 360° Axial Orbit, Live Tolerance Alignment → Pass).
   - Generate normalized per-scene voiceover MP3s (`loudnorm=I=-16:TP=-1.5:LRA=11`, 48kHz stereo) and frame-accurate `audio_gemini/timings.json` using `generate_gemini_tts.py` (**Gemini 3.8 Flash TTS** `gemini-3.8-flash-tts` via `google-genai` Interactions API `v1beta`; reads `.env` settings).
   - **Done when:** every scene has an exact `durationInFrames` synced to its audio clip.

2. **Build procedural 3D PBR hardware & studio rig**
   - **Lighting & environment (`brand.json`):** Deep steel-navy backdrop (`#08101E`) with subtle fog and CAD floor `gridHelper`, paired with 3-point industrial lighting (warm key `directionalLight`, cool cyan `#38BDF8` rim light, subtle `#F97316` under-bounce, and `hemisphereLight`) so metallic bevels catch specular highlights.
   - **Materials:** Use `meshStandardMaterial` with `metalness: 0.80–0.92`, `roughness: 0.18–0.35` for steel/stainless hardware, and toggle `emissive` / `emissiveIntensity` to highlight active inspection zones sequentially.
   - **Geometry guardrails:**
     - Verify tapered cone/hub orientation (`CylinderGeometry(radiusTop, radiusBottom, height)` rotated `Math.PI / 2` on Z) so left and right weld-neck hubs taper cleanly from the flange disc down to the pipe barrel.
     - Extend dark inner pipe bore cylinders slightly (`~0.04` units) past end/raised faces to eliminate coplanar z-fighting.
   - **Deterministic cameras:** Drive `camera.position.set(...)` and `camera.lookAt(...)` directly from `useCurrentFrame()` inside a `<CameraRig>` component inside `<ThreeCanvas>` (never use `useFrame` delta timers).

3. **Compose 3D scenes + glassmorphic HUD**
   - Load bundled offline fonts from `assets/fonts/` (`NotoSansThai-Regular.ttf`, `JetBrainsMono-Regular.ttf`, `JetBrainsMono-Bold.ttf`) with Thai `lineHeight >= 1.45` and vertical padding `>= 4px`.
   - Offset the 3D subject slightly left (`x ≈ -0.6` to `-0.8`) and `lookAt` slightly right (`x ≈ +0.9` to `+1.6`) so the 3D hardware frames cleanly beside right-hand translucent HUD cards (`rgba(11, 20, 38, 0.86)` with `rgba(56, 189, 248, 0.35)` borders).
   - Keep camera distance (`camZ >= 7.6` at `fov: 36–38`) wide enough that overhead tools (steel rulers, taper gauges, spade handles) clear the top HUD header bar with comfortable margin.
   - Sync `<Audio src={staticFile(scene.audioFile)} />` inside each `<Sequence>` plus a lower-third subtitle pill.
   - **Done when:** `npx tsc --noEmit` passes with zero errors.

4. **Sound Mix, Visual QA & Render (Approval Gate)**
   - Apply **Clean Industrial Training Mix** (`Skills/real-sound/SKILL.md` + `Skills/earshot/SKILL.md`): VO `-16 LUFS` + subtle Earshot SFX + optional ducked BGM (`-28` to `-32 dB`).
   - Render 4 keyframe stills across hero, exploded view, and macro measurement shots (`npx remotion still src/index.ts <CompId> out/previews3d/<shot>.png --frame=<N>`) and inspect every still for framing clearance, taper/mesh orientation, z-fighting, and HUD contrast.
   - **Mandatory Approval Gate:** Present the Storyboard + preview stills to the user and **wait for explicit approval ("เรนเดอร์")** before running the full MP4 render.
   - Render final 1080p MP4 only after user approval:
     ```sh
     npx remotion render src/index.ts <CompId> out/<name>-3d.mp4 --codec=h264 --crf=18 --audio-codec=aac --audio-bitrate=192k
     ```
   - Verify with `ffprobe` and **Earshot `measure`** (`-16.0 ± 0.5 LUFS`, `≤ -1.5 dBTP`, `0 clipped`).
