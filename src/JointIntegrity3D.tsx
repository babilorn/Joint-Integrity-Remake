import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import timings from './timings.json';
import { COLORS, FONT_MONO, FONT_SANS } from './theme';
import {
  GroundingStrap3D,
  IndustrialStudio3D,
  IsolationSpade3D,
  SpiralWoundGasket3D,
  SteelRuler3D,
  StudBoltRing3D,
  TaperGauge3D,
  WeldNeckFlange3D,
} from './components3d/FlangeHardware';

/* -------------------------------------------------------------------------- */
/*  Camera Rig Helper (deterministic per-frame camera position & lookAt)      */
/* -------------------------------------------------------------------------- */
const CameraRig: React.FC<{
  position: [number, number, number];
  lookAt?: [number, number, number];
}> = ({ position, lookAt = [0, 0, 0] }) => {
  const { camera } = useThree();
  camera.position.set(position[0], position[1], position[2]);
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  return null;
};

/* -------------------------------------------------------------------------- */
/*  Shared Glassmorphic HUD Top Bar & Subtitle Bar                            */
/* -------------------------------------------------------------------------- */
const HudHeader: React.FC<{ label: string; step: number }> = ({ label, step }) => (
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 76,
      background: 'linear-gradient(180deg, rgba(8,16,30,0.92) 0%, rgba(8,16,30,0.55) 100%)',
      borderBottom: '1px solid rgba(56, 189, 248, 0.25)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 48px',
      zIndex: 20,
      fontFamily: FONT_SANS,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ width: 10, height: 34, borderRadius: 3, background: COLORS.orange }} />
      <div>
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: COLORS.blueBright, fontFamily: FONT_MONO }}>
          JOINT INTEGRITY 3D • PART 1/4
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.white }}>{label}</div>
      </div>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <div
          key={n}
          style={{
            width: n === step ? 32 : 10,
            height: 10,
            borderRadius: 999,
            background: n < step ? COLORS.green : n === step ? COLORS.orange : 'rgba(148,163,184,0.35)',
          }}
        />
      ))}
      <div
        style={{
          marginLeft: 12,
          padding: '6px 14px',
          borderRadius: 8,
          background: 'rgba(56, 189, 248, 0.16)',
          border: '1px solid rgba(56, 189, 248, 0.5)',
          color: COLORS.blueBright,
          fontFamily: FONT_MONO,
          fontSize: 14,
          fontWeight: 700,
        }}
      >
        ASME PCC-1
      </div>
    </div>
  </div>
);

const HudSubtitle: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 26,
        left: 60,
        right: 60,
        display: 'flex',
        justifyContent: 'center',
        opacity,
        zIndex: 30,
        fontFamily: FONT_SANS,
      }}
    >
      <div
        style={{
          background: 'rgba(8, 16, 30, 0.88)',
          color: COLORS.white,
          padding: '13px 30px',
          borderRadius: 14,
          border: '1.5px solid rgba(56, 189, 248, 0.4)',
          fontSize: 21,
          fontWeight: 600,
          textAlign: 'center',
          maxWidth: 1620,
          boxShadow: '0 10px 28px rgba(0, 0, 0, 0.45)',
        }}
      >
        {text}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  SHOT 1: 3D Hero Establishing — Orbiting Bolted Flange Assembly            */
/* -------------------------------------------------------------------------- */
const Shot1Hero3D: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const angle = interpolate(frame, [0, 440], [0.55, 1.65]);
  const camX = Math.cos(angle) * 7.2;
  const camZ = Math.sin(angle) * 7.2;
  const titleIn = spring({ frame: frame - 10, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{ fov: 38 }}>
        <CameraRig position={[camX, 2.2, camZ]} lookAt={[-1.0, 0, 0]} />
        <IndustrialStudio3D />
        <group position={[1.4, -0.1, 0]}>
          <WeldNeckFlange3D side="left" position={[-0.08, 0, 0]} />
          <WeldNeckFlange3D side="right" position={[0.08, 0, 0]} />
          <SpiralWoundGasket3D />
          <StudBoltRing3D />
          <GroundingStrap3D />
        </group>
      </ThreeCanvas>

      {/* Hero Title HUD Overlay (left side) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: '54%',
          background: 'linear-gradient(90deg, rgba(8,16,30,0.92) 0%, rgba(8,16,30,0.62) 72%, rgba(8,16,30,0) 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 85px',
          fontFamily: FONT_SANS,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(249, 115, 22, 0.18)',
            border: `1.5px solid ${COLORS.orange}`,
            color: '#FDBA74',
            padding: '8px 18px',
            borderRadius: 999,
            width: 'fit-content',
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 700,
            opacity: titleIn,
          }}
        >
          ● 3D EQUIPMENT EDITION • PART 1/4
        </div>
        <h1
          style={{
            color: COLORS.white,
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.18,
            marginTop: 22,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 24}px)`,
          }}
        >
          เอกสารที่จำเป็น <span style={{ color: COLORS.orange }}>&amp;</span>
          <br />
          Flange Alignment
        </h1>
        <div style={{ marginTop: 20, fontSize: 24, color: '#CBD5E1', opacity: titleIn }}>
          Isolation Blind • ISO Drawing • ASME PCC-1 Check Sheet
        </div>
      </div>

      <HudSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SHOT 2: 3D Isolation Blind / Spade Sliding Between Flange Faces           */
/* -------------------------------------------------------------------------- */
const Shot2Isolation3D: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // Spade slides down cleanly into the flange gap
  const spadeSlide = spring({ frame: frame - 20, fps, config: { damping: 16 } });
  const spadeY = interpolate(spadeSlide, [0, 1], [3.2, 0]);
  const orbit = interpolate(frame, [0, 618], [0.65, 1.35]);
  const cardIn = spring({ frame: frame - 12, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{ fov: 38 }}>
        <CameraRig position={[Math.cos(orbit) * 7.6, 2.1, Math.sin(orbit) * 7.6]} lookAt={[1.6, 0.3, 0]} />
        <IndustrialStudio3D />
        <group position={[-0.6, -0.1, 0]}>
          <WeldNeckFlange3D side="left" position={[-0.45, 0, 0]} />
          <WeldNeckFlange3D side="right" position={[0.45, 0, 0]} />
          <IsolationSpade3D position={[0, spadeY, 0]} />
        </group>
      </ThreeCanvas>

      <HudHeader label="1. Isolation Blind List — ตรวจสอบตำแหน่ง ขนาด & Class Rating" step={1} />

      {/* Right Glassmorphic Equipment HUD Card */}
      <div
        style={{
          position: 'absolute',
          top: 118,
          right: 52,
          width: 660,
          background: 'rgba(11, 20, 38, 0.86)',
          border: '1.5px solid rgba(56, 189, 248, 0.35)',
          borderRadius: 20,
          padding: '26px 28px',
          color: COLORS.white,
          fontFamily: FONT_SANS,
          opacity: cardIn,
          transform: `translateX(${(1 - cardIn) * 30}px)`,
          boxShadow: '0 24px 50px rgba(0,0,0,0.45)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: COLORS.orange, fontWeight: 800 }}>
            DOCUMENT 01 • ISOLATION CONTROL SHEET
          </span>
          <span
            style={{
              background: 'rgba(249, 115, 22, 0.2)',
              border: `1px solid ${COLORS.orange}`,
              color: '#FDBA74',
              padding: '4px 12px',
              borderRadius: 8,
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            EQ: Q-1-E-1101
          </span>
        </div>

        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>
          Isolation Blind / Spade List
        </div>
        <div style={{ fontSize: 16, color: '#94A3B8', marginTop: 4 }}>
          Heat Exchanger • Job Scope: Clean &amp; Inspection (T/A)
        </div>

        {/* Hardware Spec Rows */}
        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { id: 'E-1101-01', spec: '6" × 300#', type: 'STD. SPADE', hl: true },
            { id: 'E-1101-02', spec: '6" × 300#', type: 'STD. SPADE', hl: false },
            { id: 'E-1101-03', spec: '2" × 600#', type: 'STD. SPADE', hl: false },
            { id: 'E-1101-04', spec: '2" × 600#', type: 'STD. SPADE', hl: false },
          ].map((r) => (
            <div
              key={r.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 1.2fr 1fr',
                padding: '12px 16px',
                borderRadius: 12,
                background: r.hl ? 'rgba(249, 115, 22, 0.16)' : 'rgba(30, 41, 59, 0.65)',
                border: r.hl ? `1.5px solid ${COLORS.orange}` : '1px solid rgba(148,163,184,0.2)',
                fontFamily: FONT_MONO,
                fontSize: 16,
              }}
            >
              <span style={{ fontWeight: 800, color: COLORS.blueBright }}>{r.id}</span>
              <span style={{ fontWeight: 800, color: r.hl ? '#FDBA74' : COLORS.white }}>{r.spec}</span>
              <span style={{ color: '#CBD5E1', textAlign: 'right' }}>{r.type}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {['✓ ตำแหน่ง & จำนวนหน้าแปลน', '✓ Size & Class Rating', '✓ หมายเลข Spade Tag'].map((t) => (
            <span
              key={t}
              style={{
                background: 'rgba(16, 185, 129, 0.16)',
                border: `1px solid ${COLORS.green}`,
                color: '#6EE7B7',
                padding: '7px 14px',
                borderRadius: 999,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <HudSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SHOT 3: 3D Exploded View (Flanges + Gasket + Stud Bolts + Spade)          */
/* -------------------------------------------------------------------------- */
const Shot3IsoExploded3D: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // Explode assembly smoothly between frames 45 and 140
  const explode = interpolate(frame, [45, 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const orbit = interpolate(frame, [0, 855], [0.55, 1.45]);
  const alertIn = spring({ frame: frame - 320, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{ fov: 40 }}>
        <CameraRig position={[Math.cos(orbit) * 9.2, 2.8, Math.sin(orbit) * 9.2]} lookAt={[1.6, 0, 0]} />
        <IndustrialStudio3D />
        <group position={[-0.8, 0, 0]}>
          <WeldNeckFlange3D
            side="left"
            position={[-0.12 - explode * 1.35, 0, 0]}
            highlight={explode > 0.3 && frame < 260}
            highlightColor="#38BDF8"
          />
          <WeldNeckFlange3D
            side="right"
            position={[0.12 + explode * 1.35, 0, 0]}
            highlight={explode > 0.3 && frame < 260}
            highlightColor="#38BDF8"
          />
          <SpiralWoundGasket3D position={[-explode * 0.4, 0, 0]} highlight={explode > 0.4} />
          <IsolationSpade3D position={[explode * 0.4, 0, 0]} />
          <StudBoltRing3D explode={explode} highlightBolts={explode > 0.5} />
        </group>
      </ThreeCanvas>

      <HudHeader label="2. ISO Drawing — เทียบสเปก 3D BOM กับหน้างานจริง" step={2} />

      {/* Right BOM & Mismatch Warning HUD */}
      <div
        style={{
          position: 'absolute',
          top: 118,
          right: 52,
          width: 620,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          fontFamily: FONT_SANS,
        }}
      >
        <div
          style={{
            background: 'rgba(11, 20, 38, 0.86)',
            border: '1.5px solid rgba(56, 189, 248, 0.38)',
            borderRadius: 20,
            padding: '24px 26px',
            color: COLORS.white,
            boxShadow: '0 22px 46px rgba(0,0,0,0.45)',
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: COLORS.blueBright, fontWeight: 800 }}>
            DOCUMENT 02 • PIPING ISOMETRIC BOM (EXPLODED VIEW)
          </div>
          <div style={{ fontSize: 27, fontWeight: 800, marginTop: 6 }}>
            36&quot; × 150# Series-B (304L)
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#FDBA74', marginTop: 4 }}>
            Spade No. E-1204-B1
          </div>

          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { tag: 'FLANGES', desc: '36"×150# Weld-Neck RF (304L)', color: COLORS.blueBright },
              { tag: 'GASKETS', desc: '36"×150# Spiral Wound (304L/Graphite)', color: COLORS.amber },
              { tag: 'STUD BOLTS', desc: '1-1/2"×12" B8M/8M + Heavy Hex Nuts (32)', color: '#94A3B8' },
              { tag: 'SPADE / BLIND', desc: 'Spade No. E-1204-B1 (Isolation)', color: COLORS.orange },
            ].map((b) => (
              <div
                key={b.tag}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '11px 14px',
                  borderRadius: 12,
                  background: 'rgba(30, 41, 59, 0.72)',
                  borderLeft: `4px solid ${b.color}`,
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: b.color, width: 118 }}>
                  {b.tag}
                </span>
                <span style={{ fontSize: 15, color: '#E2E8F0', fontFamily: FONT_MONO }}>{b.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Job Owner Mismatch Alert */}
        <div
          style={{
            background: 'rgba(120, 53, 15, 0.90)',
            border: `2px solid ${COLORS.amber}`,
            borderRadius: 16,
            padding: '18px 22px',
            color: '#FEF3C7',
            opacity: alertIn,
            transform: `translateY(${(1 - alertIn) * 20}px)`,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: COLORS.amber,
              color: '#0F172A',
              fontWeight: 900,
              fontSize: 22,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            !
          </div>
          <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.45 }}>
            หากสเปกหน้างานไม่ตรงกับ Isolation Blind หรือ ISO Drawing → แจ้ง{' '}
            <span style={{ color: '#FDE047', textDecoration: 'underline' }}>Job Owner</span> เพื่อ Confirm และแก้ไขทันที
          </div>
        </div>
      </div>

      <HudSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SHOT 4: 6-Point Flange Assembly Inspection (Sequential 3D Glow)           */
/* -------------------------------------------------------------------------- */
const Shot4CheckSheet3D: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Cycle active inspection zone 1..6 then lock back onto Item 1 (Alignment)
  const rawStep = Math.floor(interpolate(frame, [20, 560], [1, 7], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const activeItem = rawStep >= 7 ? 1 : rawStep;
  const orbit = interpolate(frame, [0, 883], [0.4, 2.2]);

  const items = [
    { no: 1, title: 'Position & Flange Alignment', sub: 'Centerline ≤ 1.5 mm • Parallelism ≤ 0.8 mm' },
    { no: 2, title: 'Gasket Type, Size & Rating', sub: 'Spiral Wound Gasket centering check' },
    { no: 3, title: 'Bolting & Nut Material', sub: 'Stud / Heavy Hex Nut grade check' },
    { no: 4, title: 'Bolt Engagement & Clearance', sub: 'Equal thread projection both sides' },
    { no: 5, title: 'Grounding Installation', sub: 'Copper bonding strap continuity' },
    { no: 6, title: 'Bolt Tightening Sequence', sub: '30% → 60% → 100% Actual Torque' },
  ];

  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{ fov: 38 }}>
        <CameraRig position={[Math.cos(orbit) * 7.6, 2.0, Math.sin(orbit) * 7.6]} lookAt={[1.6, 0, 0]} />
        <IndustrialStudio3D />
        <group position={[-0.6, 0, 0]}>
          <WeldNeckFlange3D side="left" position={[-0.08, 0, 0]} highlight={activeItem === 1} highlightColor="#F97316" />
          <WeldNeckFlange3D side="right" position={[0.08, 0, 0]} highlight={activeItem === 1} highlightColor="#F97316" />
          <SpiralWoundGasket3D highlight={activeItem === 2} />
          <StudBoltRing3D
            highlightBolts={activeItem === 3}
            highlightEnds={activeItem === 4}
            torqueGlow={activeItem === 6}
          />
          <GroundingStrap3D highlight={activeItem === 5} />
        </group>
      </ThreeCanvas>

      <HudHeader label="3. Flange Assembly Check Sheet — 6 จุดตรวจสอบหน้างาน" step={3} />

      {/* Right 6-Item Translucent Checklist HUD */}
      <div
        style={{
          position: 'absolute',
          top: 108,
          right: 52,
          width: 630,
          background: 'rgba(11, 20, 38, 0.86)',
          border: '1.5px solid rgba(56, 189, 248, 0.35)',
          borderRadius: 20,
          padding: '20px 24px',
          color: COLORS.white,
          fontFamily: FONT_SANS,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: COLORS.blueBright, fontWeight: 800, marginBottom: 4 }}>
          DOCUMENT 03 • FINAL INSPECTION CHECK SHEET
        </div>
        {items.map((it) => {
          const active = it.no === activeItem;
          return (
            <div
              key={it.no}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '11px 14px',
                borderRadius: 12,
                background: active ? 'rgba(249, 115, 22, 0.22)' : 'rgba(30, 41, 59, 0.55)',
                border: active ? `2px solid ${COLORS.orange}` : '1px solid rgba(148,163,184,0.18)',
                opacity: active ? 1 : 0.65,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  background: active ? COLORS.orange : '#1E293B',
                  color: COLORS.white,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT_MONO,
                  fontWeight: 800,
                  fontSize: 16,
                }}
              >
                {it.no}
              </div>
              <div>
                <div style={{ fontSize: 17, fontWeight: 800 }}>{it.title}</div>
                <div style={{ fontSize: 13, color: active ? '#FDBA74' : '#94A3B8', fontFamily: FONT_MONO }}>
                  {it.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <HudSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SHOT 5: Centerline High/Low (<= 1.5 mm) — 3D Macro OD Step + 4x90° Orbit  */
/* -------------------------------------------------------------------------- */
const Shot5Centerline3D: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // First half: Macro Side View (0..520); Second half: Smoothly orbit to Front 4x90° Axial View (520..1237)
  const viewBlend = interpolate(frame, [460, 580], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camX = interpolate(viewBlend, [0, 1], [0.2, 8.6]);
  const camY = interpolate(viewBlend, [0, 1], [1.45, 0.65]);
  const camZ = interpolate(viewBlend, [0, 1], [7.8, 2.2]);

  const rulerDrop = spring({ frame: frame - 35, fps, config: { damping: 16 } });
  const rulerY = interpolate(rulerDrop, [0, 1], [3.3, 2.02]);

  // Active 90° measurement angle around OD in second half
  const probeStep = Math.floor(
    interpolate(frame, [600, 1020], [0, 4], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
  );
  const probes = [
    { deg: 0, label: '0° (0.2 mm)', max: false },
    { deg: 90, label: '90° (0.5 mm MAX)', max: true },
    { deg: 180, label: '180° (0.1 mm)', max: false },
    { deg: 270, label: '270° (0.3 mm)', max: false },
  ];

  const showVal = frame > 520;

  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{ fov: 36 }}>
        <CameraRig position={[camX, camY, camZ]} lookAt={[0.7, 0.25, 0]} />
        <IndustrialStudio3D />

        <group position={[-0.7, -0.1, 0]}>
          {/* Left flange lower, Right flange higher (High/Low offset = 0.28 units visually representing 0.5 mm) */}
          <WeldNeckFlange3D side="left" position={[-0.06, -0.02, 0]} />
          <WeldNeckFlange3D side="right" position={[0.06, 0.26, 0]} steelColor="#7CC4FA" />
          <SpiralWoundGasket3D position={[0, 0.12, 0]} />

          {/* 3D Stainless Steel Ruler resting on high OD */}
          <SteelRuler3D position={[-0.08, rulerY, 0]} />

          {/* Glowing Red Laser Step Indicator showing the High/Low gap under ruler */}
          {rulerDrop > 0.7 && (
            <mesh position={[-0.42, 1.83, 0]}>
              <boxGeometry args={[0.08, 0.28, 0.48]} />
              <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={1.4} />
            </mesh>
          )}

          {/* 4 Measurement Probe Markers at 0°, 90°, 180°, 270° around OD */}
          {probes.map((p, idx) => {
            const rad = (p.deg * Math.PI) / 180;
            const py = 0.26 + Math.cos(rad) * 1.92;
            const pz = Math.sin(rad) * 1.92;
            const lit = viewBlend > 0.3 && probeStep >= idx;
            return (
              <mesh key={p.deg} position={[0.25, py, pz]}>
                <sphereGeometry args={[p.max && lit ? 0.19 : 0.13, 20, 20]} />
                <meshStandardMaterial
                  color={p.max && lit ? '#F97316' : lit ? '#38BDF8' : '#334155'}
                  emissive={p.max && lit ? '#F97316' : lit ? '#38BDF8' : '#000000'}
                  emissiveIntensity={lit ? 1.1 : 0}
                />
              </mesh>
            );
          })}
        </group>
      </ThreeCanvas>

      <HudHeader label="Joint Checker Trick Point — 1. Centerline High / Low (ASME PCC-1)" step={4} />

      {/* Right Glassmorphic Measurement HUD */}
      <div
        style={{
          position: 'absolute',
          top: 112,
          right: 52,
          width: 570,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          fontFamily: FONT_SANS,
        }}
      >
        <div
          style={{
            background: 'rgba(11, 20, 38, 0.88)',
            border: `2px solid ${COLORS.orange}`,
            borderRadius: 18,
            padding: '22px 24px',
            color: COLORS.white,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: COLORS.orange, fontWeight: 800 }}>
              ITEM 1A • CENTERLINE HIGH/LOW
            </span>
            <span
              style={{
                background: COLORS.orange,
                color: COLORS.white,
                padding: '5px 12px',
                borderRadius: 8,
                fontFamily: FONT_MONO,
                fontWeight: 800,
                fontSize: 16,
              }}
            >
              ≤ 1.5 mm (1/16&quot;)
            </span>
          </div>
          <p style={{ fontSize: 17, color: '#CBD5E1', marginTop: 12, lineHeight: 1.55 }}>
            วางไม้บรรทัดเหล็กทาบขอบ OD วัดระยะเยื้องครบ <strong>4 มุม ห่างกัน 90°</strong> แล้วบันทึก{' '}
            <strong>ค่าที่มากที่สุด</strong>
          </p>

          {/* 4-angle live readout */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
            {probes.map((p, idx) => {
              const lit = viewBlend > 0.3 && probeStep >= idx;
              return (
                <div
                  key={p.deg}
                  style={{
                    padding: '9px 12px',
                    borderRadius: 10,
                    background: p.max && lit ? 'rgba(249, 115, 22, 0.25)' : 'rgba(30, 41, 59, 0.65)',
                    border: p.max && lit ? `1.5px solid ${COLORS.orange}` : '1px solid rgba(148,163,184,0.2)',
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    color: p.max && lit ? '#FDBA74' : lit ? '#7DD3FC' : '#64748B',
                    fontWeight: 700,
                  }}
                >
                  {p.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* Actual Inspection Record Card */}
        <div
          style={{
            background: 'rgba(11, 20, 38, 0.88)',
            border: '2px dashed #EF4444',
            borderRadius: 18,
            padding: '18px 24px',
            color: COLORS.white,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: '#94A3B8' }}>
              ACTUAL RECORD → CENTERLINE
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 38, fontWeight: 800, color: showVal ? '#FB923C' : '#475569' }}>
              {showVal ? '0.5 mm.' : '— mm.'}
            </div>
          </div>
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.18)',
              border: `1.5px solid ${COLORS.green}`,
              color: '#6EE7B7',
              padding: '8px 16px',
              borderRadius: 10,
              fontFamily: FONT_MONO,
              fontWeight: 800,
              fontSize: 16,
              opacity: showVal ? 1 : 0.25,
            }}
          >
            ≤ 1.5 mm OK
          </div>
        </div>
      </div>

      <HudSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SHOT 6: Parallelism (<= 0.8 mm) — 3D Gap Gauge & Live Alignment -> PASSED */
/* -------------------------------------------------------------------------- */
const Shot6Parallelism3D: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // First show tilted flange gap (G_max top vs G_min bottom), then smoothly align to parallel (0 mm)
  const align = interpolate(frame, [420, 600], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tiltRad = interpolate(align, [0, 1], [-0.14, 0]);
  const diffVal = (0.6 * (1 - align)).toFixed(1);
  const passed = align > 0.92;
  const passPop = spring({ frame: passed ? frame - 590 : 0, fps, config: { damping: 12 } });

  // Taper gauge moves smoothly from top gap (G_max) down to bottom gap (G_min)
  const gaugeY = interpolate(frame, [60, 260, 420], [1.95, 1.95, -1.95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const gaugeRotZ = gaugeY > 0 ? 0 : Math.PI;

  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{ fov: 38 }}>
        <CameraRig position={[0.6, 0.35, 8.2]} lookAt={[1.1, 0, 0]} />
        <IndustrialStudio3D />

        <group position={[-0.75, 0, 0]}>
          {/* Left Flange Fixed Vertical */}
          <WeldNeckFlange3D side="left" position={[-0.36, 0, 0]} />

          {/* Right Flange Pivoting from Angled Gap -> Perfectly Parallel */}
          <group position={[0.36, -1.7, 0]} rotation={[0, 0, tiltRad]}>
            <WeldNeckFlange3D
              side="right"
              position={[0, 1.7, 0]}
              steelColor={passed ? '#34D399' : '#7CC4FA'}
              highlight={passed}
              highlightColor="#10B981"
            />
          </group>

          {/* 3D Taper / Gap Gauge probing G_max and G_min */}
          {!passed && <TaperGauge3D position={[0.02, gaugeY, 0.2]} rotation={[0, 0, gaugeRotZ]} />}

          {/* Glowing Parallelism Status Bar between Faces */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.12, 3.3, 0.12]} />
            <meshStandardMaterial
              color={passed ? '#10B981' : '#EF4444'}
              emissive={passed ? '#10B981' : '#EF4444'}
              emissiveIntensity={passed ? 1.2 : 0.7}
              transparent
              opacity={0.55}
            />
          </mesh>
        </group>
      </ThreeCanvas>

      <HudHeader label="Joint Checker Trick Point — 2. Parallelism (ความขนานหน้าแปลน)" step={5} />

      {/* Right Glassmorphic Parallelism & PASSED HUD */}
      <div
        style={{
          position: 'absolute',
          top: 112,
          right: 52,
          width: 570,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          fontFamily: FONT_SANS,
        }}
      >
        <div
          style={{
            background: 'rgba(11, 20, 38, 0.88)',
            border: `2px solid ${passed ? COLORS.green : COLORS.orange}`,
            borderRadius: 18,
            padding: '22px 24px',
            color: COLORS.white,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: passed ? COLORS.green : COLORS.orange, fontWeight: 800 }}>
              ITEM 1B • PARALLELISM
            </span>
            <span
              style={{
                background: passed ? COLORS.green : COLORS.orange,
                color: COLORS.white,
                padding: '5px 12px',
                borderRadius: 8,
                fontFamily: FONT_MONO,
                fontWeight: 800,
                fontSize: 16,
              }}
            >
              ≤ 0.8 mm (1/32&quot;)
            </span>
          </div>

          <p style={{ fontSize: 17, color: '#CBD5E1', marginTop: 12, lineHeight: 1.55 }}>
            วัดระยะช่องว่างที่ <strong>กว้างสุด (G_max)</strong> และ <strong>แคบสุด (G_min)</strong> ของหน้าแปลน 2 ฝั่งตรงข้ามกัน
          </p>

          <div
            style={{
              marginTop: 14,
              background: 'rgba(30, 41, 59, 0.85)',
              padding: '12px 16px',
              borderRadius: 12,
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 800,
              textAlign: 'center',
              color: COLORS.blueBright,
            }}
          >
            | G_max − G_min | ≤ 0.8 mm
          </div>
        </div>

        {/* Final Check Sheet Record & PASSED Stamp */}
        <div
          style={{
            background: 'rgba(11, 20, 38, 0.90)',
            border: passed ? `2.5px solid ${COLORS.green}` : '2px dashed #EF4444',
            borderRadius: 18,
            padding: '20px 24px',
            color: COLORS.white,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: '#94A3B8' }}>
              CENTERLINE: <strong style={{ color: '#FDBA74' }}>0.5 mm.</strong>  |  PARALLELISM:
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 40, fontWeight: 800, color: passed ? '#34D399' : '#FB923C' }}>
              {passed ? '0 mm.' : `${diffVal} mm.`}
            </div>
          </div>

          {passed && (
            <div
              style={{
                background: 'rgba(16, 185, 129, 0.22)',
                border: `2.5px solid ${COLORS.green}`,
                color: '#6EE7B7',
                padding: '12px 22px',
                borderRadius: 14,
                fontFamily: FONT_MONO,
                fontWeight: 800,
                fontSize: 24,
                transform: `scale(${0.7 + passPop * 0.3})`,
                opacity: passPop,
              }}
            >
              ✓ PASSED
            </div>
          )}
        </div>
      </div>

      <HudSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  Master 3D Composition                                                     */
/* -------------------------------------------------------------------------- */
export const JointIntegrity3D: React.FC = () => {
  let cursor = 0;
  const scenes = timings.map((s) => {
    const start = cursor;
    cursor += s.durationInFrames;
    return { ...s, start };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#08101E' }}>
      {scenes.map((s) => (
        <Sequence key={s.id} from={s.start} durationInFrames={s.durationInFrames}>
          <Sequence from={8}>
            <Audio src={staticFile(s.audioFile)} volume={1.0} />
          </Sequence>

          {s.id === 'scene1_intro' && <Shot1Hero3D subtitle={s.subtitle} />}
          {s.id === 'scene2_isolation_blind' && <Shot2Isolation3D subtitle={s.subtitle} />}
          {s.id === 'scene3_iso_drawing' && <Shot3IsoExploded3D subtitle={s.subtitle} />}
          {s.id === 'scene4_check_sheet' && <Shot4CheckSheet3D subtitle={s.subtitle} />}
          {s.id === 'scene5_centerline' && <Shot5Centerline3D subtitle={s.subtitle} />}
          {s.id === 'scene6_parallelism' && <Shot6Parallelism3D subtitle={s.subtitle} />}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
