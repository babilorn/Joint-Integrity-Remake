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
import { EngineerAvatar } from './components/EngineerAvatar';
import { IsoDrawingCard, IsolationSheetCard } from './components/DocumentsBoard';
import { InspectionRowCard } from './components/AlignmentDiagrams';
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
/*  Camera Rig Helper                                                         */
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
/*  Shared Light Blueprint Chrome & Framed 3D Viewport Wrapper                */
/* -------------------------------------------------------------------------- */
const LightBlueprintBg: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: COLORS.bgLight,
      backgroundImage: `linear-gradient(to right, ${COLORS.bgGrid} 1px, transparent 1px),
                        linear-gradient(to bottom, ${COLORS.bgGrid} 1px, transparent 1px)`,
      backgroundSize: '48px 48px',
    }}
  />
);

const HybridHeader: React.FC<{ label: string; step: number }> = ({ label, step }) => (
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 74,
      background: 'rgba(255, 255, 255, 0.96)',
      borderBottom: `2px solid ${COLORS.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 52px',
      zIndex: 20,
      fontFamily: FONT_SANS,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ width: 12, height: 34, borderRadius: 4, background: COLORS.orange }} />
      <div>
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: COLORS.blue, fontFamily: FONT_MONO }}>
          JOINT INTEGRITY HYBRID (2D + 3D) • PART 1/4
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.navy }}>{label}</div>
      </div>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <div
          key={n}
          style={{
            width: n === step ? 32 : 11,
            height: 11,
            borderRadius: 999,
            background: n < step ? COLORS.green : n === step ? COLORS.orange : '#CBD5E1',
          }}
        />
      ))}
      <div
        style={{
          marginLeft: 12,
          padding: '6px 14px',
          borderRadius: 8,
          background: COLORS.navyDark,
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

const HybridSubtitle: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 24,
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
          background: 'rgba(11, 19, 43, 0.92)',
          color: COLORS.white,
          padding: '12px 28px',
          borderRadius: 14,
          border: '1.5px solid rgba(56, 189, 248, 0.4)',
          fontSize: 21,
          fontWeight: 600,
          textAlign: 'center',
          maxWidth: 1620,
          boxShadow: '0 10px 26px rgba(11, 19, 43, 0.28)',
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Viewport3DCard: React.FC<{
  title: string;
  badge?: string;
  width: number;
  height: number;
  children: React.ReactNode;
}> = ({ title, badge = '3D LIVE VIEW', width, height, children }) => (
  <div
    style={{
      width,
      borderRadius: 18,
      overflow: 'hidden',
      border: `2px solid ${COLORS.navy}`,
      boxShadow: '0 18px 40px rgba(15, 23, 42, 0.18)',
      background: '#08101E',
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    <div
      style={{
        height: 40,
        background: COLORS.navyDark,
        borderBottom: '1px solid rgba(56, 189, 248, 0.25)',
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontFamily: FONT_MONO,
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 700, color: '#E2E8F0' }}>{title}</span>
      <span
        style={{
          fontSize: 11,
          fontWeight: 800,
          color: COLORS.orange,
          background: 'rgba(249, 115, 22, 0.18)',
          padding: '3px 9px',
          borderRadius: 999,
        }}
      >
        ● {badge}
      </span>
    </div>
    <div style={{ width, height: height - 40, position: 'relative' }}>{children}</div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  SCENE 1: Dramatic Full-Screen 3D Hero Intro                               */
/* -------------------------------------------------------------------------- */
const HybridScene1Intro: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const angle = interpolate(frame, [0, 440], [0.55, 1.6]);
  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{ fov: 38 }}>
        <CameraRig position={[Math.cos(angle) * 7.2, 2.2, Math.sin(angle) * 7.2]} lookAt={[-1.0, 0, 0]} />
        <IndustrialStudio3D />
        <group position={[1.4, -0.1, 0]}>
          <WeldNeckFlange3D side="left" position={[-0.08, 0, 0]} />
          <WeldNeckFlange3D side="right" position={[0.08, 0, 0]} />
          <SpiralWoundGasket3D />
          <StudBoltRing3D />
          <GroundingStrap3D />
        </group>
      </ThreeCanvas>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: '56%',
          background: 'linear-gradient(90deg, rgba(8,16,30,0.94) 0%, rgba(8,16,30,0.68) 72%, rgba(8,16,30,0) 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 90px',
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
          ● HYBRID 2D + 3D EDITION • PART 1/4
        </div>
        <h1
          style={{
            color: COLORS.white,
            fontSize: 70,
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
        <div style={{ marginTop: 22, fontSize: 25, color: '#CBD5E1', opacity: titleIn, display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ background: COLORS.blue, color: COLORS.white, padding: '5px 14px', borderRadius: 8, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 20 }}>
            ASME PCC-1
          </span>
          <span>Isolation Blind • ISO Drawing • Check Sheet</span>
        </div>
      </div>

      <HybridSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 2: 2D Isolation Control Sheet + 3D Spade Viewport + Engineer        */
/* -------------------------------------------------------------------------- */
const HybridScene2Isolation: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spadeSlide = spring({ frame: frame - 18, fps, config: { damping: 16 } });
  const spadeY = interpolate(spadeSlide, [0, 1], [3.0, 0]);
  const orbit = interpolate(frame, [0, 618], [0.65, 1.3]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <HybridHeader label="1. Isolation Blind List — เอกสารควบคุมการใส่แผ่น Blind / Spade" step={1} />

      <div
        style={{
          position: 'absolute',
          top: 98,
          left: 52,
          right: 52,
          bottom: 98,
          display: 'grid',
          gridTemplateColumns: '560px 1fr',
          gap: 34,
          alignItems: 'center',
        }}
      >
        {/* Left: Embedded 3D Isolation Spade + Mini Engineer Presenter Strip */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Viewport3DCard title="ISOLATION SPADE / BLIND INSERTION" badge="3D HARDWARE" width={560} height={470}>
            <ThreeCanvas width={560} height={430} camera={{ fov: 38 }}>
              <CameraRig position={[Math.cos(orbit) * 6.8, 1.8, Math.sin(orbit) * 6.8]} lookAt={[0, 0.35, 0]} />
              <IndustrialStudio3D />
              <WeldNeckFlange3D side="left" position={[-0.45, 0, 0]} />
              <WeldNeckFlange3D side="right" position={[0.45, 0, 0]} />
              <IsolationSpade3D position={[0, spadeY, 0]} />
            </ThreeCanvas>
          </Viewport3DCard>

          {/* Compact Engineer Presenter Callout Card */}
          <div
            style={{
              background: COLORS.white,
              borderRadius: 16,
              border: `2px solid ${COLORS.border}`,
              padding: '12px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              boxShadow: '0 10px 24px rgba(15,23,42,0.06)',
              height: 188,
              overflow: 'hidden',
            }}
          >
            <div style={{ width: 135, height: 175, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', flexShrink: 0 }}>
              <EngineerAvatar scale={0.46} gesturing />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: COLORS.orange, fontFamily: FONT_MONO }}>
                STEP 01 OF 03 • FIELD CHECK
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, marginTop: 4 }}>
                ตรวจสอบตำแหน่ง จำนวน ขนาด และ Class Rating
              </div>
              <div style={{ fontSize: 15, color: COLORS.slate, marginTop: 4 }}>
                เทียบป้ายแท็ก Spade หน้างานให้ตรงกับ Isolation Control Sheet
              </div>
            </div>
          </div>
        </div>

        {/* Right: Crisp 2D Isolation Control Sheet */}
        <div>
          <IsolationSheetCard />
        </div>
      </div>

      <HybridSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 3: 3D Exploded View + 2D Piping Isometric Drawing & Job Owner Alert */
/* -------------------------------------------------------------------------- */
const HybridScene3Iso: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();

  const explode = interpolate(frame, [40, 145], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const orbit = interpolate(frame, [0, 855], [0.55, 1.45]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <HybridHeader label="2. Piping Isometric Drawing — เทียบ 3D Exploded BOM กับแบบ ISO" step={2} />

      <div
        style={{
          position: 'absolute',
          top: 98,
          left: 52,
          right: 52,
          bottom: 98,
          display: 'grid',
          gridTemplateColumns: '560px 1fr',
          gap: 32,
          alignItems: 'center',
        }}
      >
        {/* Left: Embedded 3D Exploded View Viewport */}
        <Viewport3DCard title='36" × 150# SERIES-B (304L) • EXPLODED VIEW' badge="3D BOM" width={560} height={660}>
          <ThreeCanvas width={560} height={620} camera={{ fov: 42 }}>
            <CameraRig position={[Math.cos(orbit) * 8.6, 2.4, Math.sin(orbit) * 8.6]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <WeldNeckFlange3D
              side="left"
              position={[-0.12 - explode * 1.25, 0, 0]}
              highlight={explode > 0.3 && frame < 260}
              highlightColor="#38BDF8"
            />
            <WeldNeckFlange3D
              side="right"
              position={[0.12 + explode * 1.25, 0, 0]}
              highlight={explode > 0.3 && frame < 260}
              highlightColor="#38BDF8"
            />
            <SpiralWoundGasket3D position={[-explode * 0.38, 0, 0]} highlight={explode > 0.4} />
            <IsolationSpade3D position={[explode * 0.38, 0, 0]} />
            <StudBoltRing3D explode={explode} highlightBolts={explode > 0.5} />
          </ThreeCanvas>
        </Viewport3DCard>

        {/* Right: Crisp 2D ISO Drawing + BOM + Amber Job Owner Alert */}
        <div>
          <IsoDrawingCard />
        </div>
      </div>

      <HybridSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 4: 3D 6-Point Glowing Flange + Synced 2D Final Inspection Sheet     */
/* -------------------------------------------------------------------------- */
const HybridScene4CheckSheet: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();

  const rawStep = Math.floor(
    interpolate(frame, [20, 560], [1, 7], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
  );
  const activeItem = rawStep >= 7 ? 1 : rawStep;
  const orbit = interpolate(frame, [0, 883], [0.45, 2.2]);

  const items = [
    { no: 1, name: 'Position & Flange Alignment', sub: 'Centerline ≤ 1.5 mm  |  Parallelism ≤ 0.8 mm' },
    { no: 2, name: 'Correct Gasket Type, Size, Material & Rating', sub: 'Spiral Wound Gasket verified vs ISO & Blind List' },
    { no: 3, name: 'Correct Bolting & Nut Type and Material', sub: 'Stud Bolt & Heavy Hex Nut material grade' },
    { no: 4, name: 'Bolt Engagement & Equal Clearance', sub: 'Equal thread projection on both sides' },
    { no: 5, name: 'Grounding Installation Completed (If any)', sub: 'Copper bonding strap & continuity check' },
    { no: 6, name: 'Bolt Tightening Sequence & Torque', sub: '1st 30%  →  2nd 60%  →  3rd 100% Actual Torque' },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <HybridHeader label="3. Flange Assembly Check Sheet — ตรวจครบ 6 จุดบนอุปกรณ์จริง" step={3} />

      <div
        style={{
          position: 'absolute',
          top: 98,
          left: 52,
          right: 52,
          bottom: 98,
          display: 'grid',
          gridTemplateColumns: '560px 1fr',
          gap: 32,
          alignItems: 'center',
        }}
      >
        {/* Left: Live 3D Orbiting Flange with Emissive Zone Highlight */}
        <Viewport3DCard
          title={`ACTIVE 3D INSPECTION ZONE: ITEM ${activeItem}`}
          badge="3D SYNC"
          width={560}
          height={660}
        >
          <ThreeCanvas width={560} height={620} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(orbit) * 6.9, 1.9, Math.sin(orbit) * 6.9]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <WeldNeckFlange3D side="left" position={[-0.08, 0, 0]} highlight={activeItem === 1} highlightColor="#F97316" />
            <WeldNeckFlange3D side="right" position={[0.08, 0, 0]} highlight={activeItem === 1} highlightColor="#F97316" />
            <SpiralWoundGasket3D highlight={activeItem === 2} />
            <StudBoltRing3D
              highlightBolts={activeItem === 3}
              highlightEnds={activeItem === 4}
              torqueGlow={activeItem === 6}
            />
            <GroundingStrap3D highlight={activeItem === 5} />
          </ThreeCanvas>
        </Viewport3DCard>

        {/* Right: Synced 2D Check Sheet Card */}
        <div
          style={{
            background: COLORS.white,
            borderRadius: 20,
            border: `2px solid ${COLORS.border}`,
            boxShadow: '0 22px 50px rgba(15, 23, 42, 0.08)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: COLORS.navyDark,
              color: COLORS.white,
              padding: '18px 26px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: 13, letterSpacing: 2, color: COLORS.blueBright, fontWeight: 700, fontFamily: FONT_MONO }}>
                DOCUMENT 03 • ASME PCC-1 RECORD
              </div>
              <div style={{ fontSize: 25, fontWeight: 800, marginTop: 2 }}>
                Flange Assembly Final Inspection Sheet
              </div>
            </div>
            <div
              style={{
                background: 'rgba(16, 185, 129, 0.18)',
                border: `1.5px solid ${COLORS.green}`,
                color: '#6EE7B7',
                padding: '7px 14px',
                borderRadius: 8,
                fontFamily: FONT_MONO,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              JOINT CHECKER
            </div>
          </div>

          <div style={{ padding: '18px 24px 24px', display: 'flex', flexDirection: 'column', gap: 11 }}>
            {items.map((it) => {
              const active = it.no === activeItem;
              return (
                <div
                  key={it.no}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '13px 18px',
                    borderRadius: 12,
                    background: active ? COLORS.orangeSoft : '#F8FAFC',
                    border: active ? `2.5px solid ${COLORS.orange}` : '1px solid #E2E8F0',
                    opacity: active ? 1 : 0.65,
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: active ? COLORS.orange : COLORS.navy,
                      color: COLORS.white,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontFamily: FONT_MONO,
                      fontSize: 17,
                      flexShrink: 0,
                    }}
                  >
                    {it.no}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.navy }}>{it.name}</div>
                    <div style={{ fontSize: 14, color: active ? '#C2410C' : COLORS.slate, fontFamily: FONT_MONO, marginTop: 2 }}>
                      {it.sub}
                    </div>
                  </div>
                  {active && (
                    <div
                      style={{
                        background: COLORS.orange,
                        color: COLORS.white,
                        padding: '5px 11px',
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 800,
                        fontFamily: FONT_MONO,
                      }}
                    >
                      CHECKING
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <HybridSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 5: Centerline High/Low — 2D Dashboard + 3D Macro Ruler & 4x90°      */
/* -------------------------------------------------------------------------- */
const HybridScene5Centerline: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const viewBlend = interpolate(frame, [460, 580], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camX = interpolate(viewBlend, [0, 1], [0.0, 7.8]);
  const camY = interpolate(viewBlend, [0, 1], [1.35, 0.55]);
  const camZ = interpolate(viewBlend, [0, 1], [7.2, 1.8]);

  const rulerDrop = spring({ frame: frame - 35, fps, config: { damping: 16 } });
  const rulerY = interpolate(rulerDrop, [0, 1], [3.3, 2.02]);

  const probeStep = Math.floor(
    interpolate(frame, [600, 1020], [0, 4], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
  );
  const probes = [
    { deg: 0, label: '0° : 0.2 mm', max: false },
    { deg: 90, label: '90° : 0.5 mm MAX', max: true },
    { deg: 180, label: '180° : 0.1 mm', max: false },
    { deg: 270, label: '270° : 0.3 mm', max: false },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <HybridHeader label="Joint Checker Trick Point — 1. Centerline High / Low (ASME PCC-1)" step={4} />

      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 52,
          right: 52,
          bottom: 96,
          display: 'grid',
          gridTemplateColumns: '520px 1fr',
          gap: 28,
          alignItems: 'stretch',
        }}
      >
        {/* Left: 2D Target Card + Criterion 1 + 4x90° Live Readout */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              background: COLORS.navyDark,
              color: COLORS.white,
              borderRadius: 18,
              padding: '20px 22px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none" style={{ flexShrink: 0 }}>
              <circle cx="32" cy="32" r="28" stroke="#F97316" strokeWidth="4" />
              <circle cx="32" cy="32" r="18" stroke="#38BDF8" strokeWidth="4" />
              <circle cx="32" cy="32" r="7" fill="#F97316" />
              <line x1="32" y1="32" x2="56" y2="8" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            <div>
              <div style={{ fontSize: 12, color: COLORS.blueBright, fontWeight: 700, fontFamily: FONT_MONO }}>
                ITEM 1A • FLANGE ALIGNMENT
              </div>
              <div style={{ fontSize: 25, fontWeight: 800 }}>Joint Checker Trick Point</div>
            </div>
          </div>

          <div
            style={{
              background: COLORS.white,
              borderRadius: 18,
              padding: '22px 24px',
              border: `3px solid ${COLORS.orange}`,
              boxShadow: '0 14px 32px rgba(249, 115, 22, 0.12)',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy }}>1. Centerline High / Low</span>
                <span
                  style={{
                    background: COLORS.orange,
                    color: COLORS.white,
                    padding: '5px 12px',
                    borderRadius: 8,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 800,
                  }}
                >
                  ≤ 1.5 mm
                </span>
              </div>
              <p style={{ fontSize: 17, color: COLORS.slate, marginTop: 12, lineHeight: 1.55 }}>
                วางไม้บรรทัดเหล็กทาบขอบ OD หน้าแปลน วัดระยะเยื้องให้ครบ <strong>4 มุม ห่างกัน 90°</strong> และยึด{' '}
                <strong>ค่าที่มากที่สุด</strong>
              </p>
            </div>

            {/* 4-position live readout grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
              {probes.map((p, idx) => {
                const lit = viewBlend > 0.3 && probeStep >= idx;
                return (
                  <div
                    key={p.deg}
                    style={{
                      padding: '11px 14px',
                      borderRadius: 10,
                      background: p.max && lit ? COLORS.orangeSoft : '#F8FAFC',
                      border: p.max && lit ? `2px solid ${COLORS.orange}` : `1px solid ${COLORS.border}`,
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 800,
                      color: p.max && lit ? '#C2410C' : lit ? COLORS.blue : COLORS.slateLight,
                    }}
                  >
                    {p.label}
                  </div>
                );
              })}
            </div>

            <div
              style={{
                marginTop: 14,
                padding: '10px 14px',
                borderRadius: 10,
                background: COLORS.greenSoft,
                border: `1.5px solid ${COLORS.green}`,
                color: '#047857',
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              Actual Max: 0.5 mm ≤ 1.5 mm ✓
            </div>
          </div>
        </div>

        {/* Right: Top 2D Inspection Row + Bottom 3D Macro OD Ruler Viewport */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, justifyContent: 'space-between' }}>
          <InspectionRowCard
            activeField="centerline"
            showCenterlineVal={frame > 480}
            showParallelismVal={false}
            showPassed={false}
          />

          <Viewport3DCard
            title="3D MACRO — STEEL RULER ON OD STEP & 4 × 90° AXIAL CHECK"
            badge={viewBlend > 0.5 ? '4 × 90° VIEW' : 'MACRO SIDE VIEW'}
            width={1268}
            height={480}
          >
            <ThreeCanvas width={1268} height={440} camera={{ fov: 36 }}>
              <CameraRig position={[camX, camY, camZ]} lookAt={[0, 0.2, 0]} />
              <IndustrialStudio3D />
              <WeldNeckFlange3D side="left" position={[-0.06, -0.02, 0]} />
              <WeldNeckFlange3D side="right" position={[0.06, 0.26, 0]} steelColor="#7CC4FA" />
              <SpiralWoundGasket3D position={[0, 0.12, 0]} />
              <SteelRuler3D position={[-0.08, rulerY, 0]} />
              {rulerDrop > 0.7 && (
                <mesh position={[-0.42, 1.83, 0]}>
                  <boxGeometry args={[0.08, 0.28, 0.48]} />
                  <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={1.4} />
                </mesh>
              )}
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
            </ThreeCanvas>
          </Viewport3DCard>
        </div>
      </div>

      <HybridSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 6: Parallelism — 2D Dashboard + 3D Gap Alignment -> PASSED          */
/* -------------------------------------------------------------------------- */
const HybridScene6Parallelism: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();

  const align = interpolate(frame, [420, 600], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tiltRad = interpolate(align, [0, 1], [-0.14, 0]);
  const diffVal = (0.6 * (1 - align)).toFixed(1);
  const passed = align > 0.92;

  const gaugeY = interpolate(frame, [60, 260, 420], [1.95, 1.95, -1.95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const gaugeRotZ = gaugeY > 0 ? 0 : Math.PI;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <HybridHeader label="Joint Checker Trick Point — 2. Parallelism (ความขนานหน้าแปลน)" step={5} />

      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 52,
          right: 52,
          bottom: 96,
          display: 'grid',
          gridTemplateColumns: '520px 1fr',
          gap: 28,
          alignItems: 'stretch',
        }}
      >
        {/* Left: Completed Centerline + Active Parallelism Formula Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              background: COLORS.greenSoft,
              borderRadius: 16,
              padding: '16px 20px',
              border: `2px solid ${COLORS.green}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.navy }}>1. Centerline High / Low</div>
              <div style={{ fontSize: 14, color: '#047857', fontFamily: FONT_MONO, fontWeight: 700 }}>
                Actual: 0.5 mm (≤ 1.5 mm)
              </div>
            </div>
            <span style={{ background: COLORS.green, color: COLORS.white, padding: '5px 12px', borderRadius: 8, fontFamily: FONT_MONO, fontWeight: 800 }}>
              ✓ OK
            </span>
          </div>

          <div
            style={{
              background: COLORS.white,
              borderRadius: 18,
              padding: '22px 24px',
              border: `3px solid ${passed ? COLORS.green : COLORS.orange}`,
              boxShadow: '0 14px 32px rgba(15, 23, 42, 0.08)',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy }}>2. Parallelism (ความขนาน)</span>
                <span
                  style={{
                    background: passed ? COLORS.green : COLORS.orange,
                    color: COLORS.white,
                    padding: '5px 12px',
                    borderRadius: 8,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 800,
                  }}
                >
                  ≤ 0.8 mm
                </span>
              </div>
              <p style={{ fontSize: 17, color: COLORS.slate, marginTop: 12, lineHeight: 1.55 }}>
                วัดระยะช่องว่างที่ <strong>กว้างสุด (G_max)</strong> และ <strong>แคบสุด (G_min)</strong> ของหน้าแปลน 2 ฝั่งตรงข้ามกัน
              </p>

              <div
                style={{
                  marginTop: 18,
                  background: COLORS.navyDark,
                  color: COLORS.blueBright,
                  padding: '14px 16px',
                  borderRadius: 12,
                  fontFamily: FONT_MONO,
                  fontSize: 19,
                  fontWeight: 800,
                  textAlign: 'center',
                }}
              >
                | G_max − G_min | ≤ 0.8 mm
              </div>
            </div>

            <div
              style={{
                background: passed ? COLORS.greenSoft : COLORS.orangeSoft,
                border: `2px solid ${passed ? COLORS.green : COLORS.orange}`,
                borderRadius: 14,
                padding: '16px 18px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.slate, fontFamily: FONT_MONO }}>
                  LIVE GAP DIFFERENCE
                </div>
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 800,
                    fontFamily: FONT_MONO,
                    color: passed ? '#047857' : '#C2410C',
                  }}
                >
                  {passed ? '0.0 mm ✓' : `${diffVal} mm`}
                </div>
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: passed ? '#047857' : '#9A3412', maxWidth: 180, textAlign: 'right' }}>
                {passed ? 'หน้าแปลนขนานสมบูรณ์ ผ่านเกณฑ์!' : 'กำลังปรับแนวความขนาน'}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Top 2D Inspection Row + Bottom 3D Parallelism Viewport */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, justifyContent: 'space-between' }}>
          <InspectionRowCard
            activeField="parallelism"
            showCenterlineVal={true}
            showParallelismVal={passed}
            showPassed={passed}
          />

          <Viewport3DCard
            title="3D GAP MEASUREMENT — G_max VS G_min LIVE ALIGNMENT"
            badge={passed ? 'ALIGNED 0.0 mm ✓' : 'MEASURING GAP'}
            width={1268}
            height={480}
          >
            <ThreeCanvas width={1268} height={440} camera={{ fov: 36 }}>
              <CameraRig position={[0, 0.3, 7.6]} lookAt={[0, 0, 0]} />
              <IndustrialStudio3D />
              <WeldNeckFlange3D side="left" position={[-0.36, 0, 0]} />
              <group position={[0.36, -1.7, 0]} rotation={[0, 0, tiltRad]}>
                <WeldNeckFlange3D
                  side="right"
                  position={[0, 1.7, 0]}
                  steelColor={passed ? '#34D399' : '#7CC4FA'}
                  highlight={passed}
                  highlightColor="#10B981"
                />
              </group>
              {!passed && <TaperGauge3D position={[0.02, gaugeY, 0.2]} rotation={[0, 0, gaugeRotZ]} />}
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
            </ThreeCanvas>
          </Viewport3DCard>
        </div>
      </div>

      <HybridSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  Master Hybrid Composition                                                 */
/* -------------------------------------------------------------------------- */
export const JointIntegrityHybrid: React.FC = () => {
  let cursor = 0;
  const scenes = timings.map((s) => {
    const start = cursor;
    cursor += s.durationInFrames;
    return { ...s, start };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgLight }}>
      {scenes.map((s) => (
        <Sequence key={s.id} from={s.start} durationInFrames={s.durationInFrames}>
          <Sequence from={8}>
            <Audio src={staticFile(s.audioFile)} volume={1.0} />
          </Sequence>

          {s.id === 'scene1_intro' && <HybridScene1Intro subtitle={s.subtitle} />}
          {s.id === 'scene2_isolation_blind' && <HybridScene2Isolation subtitle={s.subtitle} />}
          {s.id === 'scene3_iso_drawing' && <HybridScene3Iso subtitle={s.subtitle} />}
          {s.id === 'scene4_check_sheet' && <HybridScene4CheckSheet subtitle={s.subtitle} />}
          {s.id === 'scene5_centerline' && <HybridScene5Centerline subtitle={s.subtitle} />}
          {s.id === 'scene6_parallelism' && <HybridScene6Parallelism subtitle={s.subtitle} />}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
