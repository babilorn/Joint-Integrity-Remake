import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import timingsFull from './timings_full.json';
import beats from './beats_full.json';
import { COLORS, FONT_MONO, FONT_SANS } from './theme';

// Convert spoken audio timestamp (seconds) into exact scene frame (audio starts at frame 6)
const beatFrame = (sec: number) => Math.max(0, Math.round(sec * 30) + 6);
import { EngineerAvatar } from './components/EngineerAvatar';
import { IsoDrawingCard, IsolationSheetCard } from './components/DocumentsBoard';
import { InspectionRowCard } from './components/AlignmentDiagrams';
import {
  CaseStudyBoard,
  FlangeCodeBoard,
  RoadmapRolesBoard,
  RoughnessTableBoard,
  StandardsCompareBoard,
} from './components/Part1Boards';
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
import {
  ExcessiveGap3D,
  FlangeFaceShowcase3D,
  FlangeTypeShowcase3D,
  LeakAlertFlange3D,
  StampedCodeFlange3D,
  SurfaceCondition3D,
  TwoHoleAlignment3D,
} from './components3d/Part1Hardware';

const CameraRig: React.FC<{
  position: [number, number, number];
  lookAt?: [number, number, number];
}> = ({ position, lookAt = [0, 0, 0] }) => {
  const { camera } = useThree();
  camera.position.set(position[0], position[1], position[2]);
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  return null;
};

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

const EpisodeHeader: React.FC<{ chapter: number; label: string }> = ({ chapter, label }) => (
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 76,
      background: 'rgba(255, 255, 255, 0.97)',
      borderBottom: `2px solid ${COLORS.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 44px',
      zIndex: 20,
      fontFamily: FONT_SANS,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Img src={staticFile('logo-gc.png')} style={{ height: 42, objectFit: 'contain' }} />
      <div style={{ width: 2, height: 36, background: COLORS.border }} />
      <div style={{ width: 10, height: 34, borderRadius: 4, background: COLORS.orange }} />
      <div>
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: COLORS.blue, fontFamily: FONT_MONO }}>
          JOINT INTEGRITY PART 1/4 • CHAPTER {chapter} OF 5
        </div>
        <div style={{ fontSize: 21, fontWeight: 800, color: COLORS.navy, paddingTop: 2, paddingBottom: 2 }}>{label}</div>
      </div>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <div
          key={n}
          style={{
            width: n === chapter ? 34 : 11,
            height: 11,
            borderRadius: 999,
            background: n < chapter ? COLORS.green : n === chapter ? COLORS.orange : '#CBD5E1',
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

const DocControlFooter: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <>
    <div
      style={{
        position: 'absolute',
        bottom: 6,
        left: 28,
        fontFamily: FONT_MONO,
        fontSize: 11,
        fontWeight: 600,
        color: dark ? 'rgba(148,163,184,0.65)' : 'rgba(71,85,105,0.75)',
        zIndex: 15,
      }}
    >
      GC TECHNICAL TRAINING • DOC: GC-JI-01 REV.02
    </div>
    <div
      style={{
        position: 'absolute',
        bottom: 6,
        right: 28,
        fontFamily: FONT_MONO,
        fontSize: 11,
        fontWeight: 600,
        color: dark ? 'rgba(148,163,184,0.65)' : 'rgba(71,85,105,0.75)',
        zIndex: 15,
      }}
    >
      REF: ASME B16.5 / ASME B16.47 / ASME PCC-1-2019
    </div>
  </>
);

const EpisodeSubtitle: React.FC<{ text: string }> = ({ text }) => {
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
          padding: '13px 28px',
          borderRadius: 14,
          border: '1.5px solid rgba(56, 189, 248, 0.4)',
          fontSize: 21,
          fontWeight: 600,
          lineHeight: 1.48,
          textAlign: 'center',
          maxWidth: 1640,
          boxShadow: '0 10px 26px rgba(11, 19, 43, 0.28)',
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Viewport3D: React.FC<{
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
/*  CHAPTER 1 SCENES (S01, S02, S03)                                          */
/* -------------------------------------------------------------------------- */
const S01Intro: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const angle = interpolate(frame, [0, 420], [0.55, 1.55]);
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
          top: 38,
          left: 90,
          background: 'rgba(255, 255, 255, 0.96)',
          padding: '10px 22px',
          borderRadius: 14,
          boxShadow: '0 10px 28px rgba(0, 0, 0, 0.35)',
          zIndex: 25,
          opacity: titleIn,
        }}
      >
        <Img src={staticFile('logo-gc.png')} style={{ height: 46, objectFit: 'contain', display: 'block' }} />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: '58%',
          background: 'linear-gradient(90deg, rgba(8,16,30,0.94) 0%, rgba(8,16,30,0.7) 74%, rgba(8,16,30,0) 100%)',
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
          ● JOINT INTEGRITY TRAINING • PART 1/4
        </div>
        <h1
          style={{
            color: COLORS.white,
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.22,
            marginTop: 22,
            paddingTop: 6,
            paddingBottom: 6,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 24}px)`,
          }}
        >
          Good Practice for
          <br />
          <span style={{ color: COLORS.orange }}>Flange Assembly</span>
        </h1>
        <div style={{ marginTop: 20, fontSize: 24, color: '#CBD5E1', opacity: titleIn, display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ background: COLORS.blue, color: COLORS.white, padding: '5px 14px', borderRadius: 8, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 20 }}>
            ASME PCC-1
          </span>
          <span>มาตรฐานการประกอบและตรวจสอบหน้าแปลนเพื่อ Zero Leak</span>
        </div>
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

const S02CaseStudy: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const pulse = (Math.sin(frame / 8) + 1) / 2;
  const orbit = interpolate(frame, [0, 750], [0.55, 1.35]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={1} label="บทเรียนราคาแพงจาก Flange Leak (Why Flange Assembly Matters)" />
      <div style={{ position: 'absolute', top: 100, left: 52, right: 52, bottom: 100, display: 'grid', gridTemplateColumns: '560px 1fr', gap: 34, alignItems: 'center' }}>
        <Viewport3D title="HYDROCARBON LEAK HAZARD SIMULATION" badge="LOPC RISK" width={560} height={640}>
          <ThreeCanvas width={560} height={600} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(orbit) * 7.0, 1.9, Math.sin(orbit) * 7.0]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <LeakAlertFlange3D pulse={pulse} />
          </ThreeCanvas>
        </Viewport3D>
        <CaseStudyBoard
          case1Frame={beatFrame(beats.s02_case_study.case1)}
          case2Frame={beatFrame(beats.s02_case_study.case2)}
        />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

const S03Roadmap: React.FC<{ subtitle: string }> = ({ subtitle }) => (
  <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
    <LightBlueprintBg />
    <EpisodeHeader chapter={1} label="เส้นทางสู่ Zero Leak & บทบาท 3 ตำแหน่งหลัก" />
    <div style={{ position: 'absolute', top: 104, left: 56, right: 56, bottom: 104, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <RoadmapRolesBoard
        stepFrames={[
          beatFrame(beats.s03_roadmap_roles.step1),
          beatFrame(beats.s03_roadmap_roles.step2),
          beatFrame(beats.s03_roadmap_roles.step3),
          beatFrame(beats.s03_roadmap_roles.step4),
        ]}
        rolesFrame={beatFrame(beats.s03_roadmap_roles.roles)}
        topicsFrame={beatFrame(beats.s03_roadmap_roles.topics)}
      />
    </div>
    <EpisodeSubtitle text={subtitle} />
  </AbsoluteFill>
);

/* -------------------------------------------------------------------------- */
/*  CHAPTER 2 SCENES (S04, S05, S06, S07)                                     */
/* -------------------------------------------------------------------------- */
const S04Standards: React.FC<{ subtitle: string }> = ({ subtitle }) => (
  <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
    <LightBlueprintBg />
    <EpisodeHeader chapter={2} label="มาตรฐานหน้าแปลนอุตสาหกรรม (ASME B16.5 & ASME B16.47)" />
    <div style={{ position: 'absolute', top: 104, left: 56, right: 56, bottom: 104, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <StandardsCompareBoard
        b165Frame={beatFrame(beats.s04_standards.b165)}
        b1647Frame={beatFrame(beats.s04_standards.b1647)}
        seriesFrame={beatFrame(beats.s04_standards.series_ab)}
      />
    </div>
    <EpisodeSubtitle text={subtitle} />
  </AbsoluteFill>
);

const S05FlangeTypes: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beats.s05_flange_types;
  const thresholds = [beatFrame(b.wn), beatFrame(b.so), beatFrame(b.sw), beatFrame(b.th), beatFrame(b.bl)];
  let typeIndex = 0;
  for (let i = 0; i < thresholds.length; i++) {
    if (frame >= thresholds[i]) typeIndex = i;
  }
  const orbit = interpolate(frame, [0, durFrames], [0.6, 3.2]);

  const types = [
    { code: 'WN', name: 'Welding Neck (WN)', desc: 'คอเชื่อมลาด แข็งแรง ทนความดัน/อุณหภูมิสูง นิยมสูงสุดในโรงงาน' },
    { code: 'SO', name: 'Slip-On (SO)', desc: 'สวมเข้ากับปลายท่อแล้วเชื่อมด้านในและด้านนอก' },
    { code: 'SW', name: 'Socket Weld (SW)', desc: 'สวมบ่ารับท่อ เหมาะสำหรับท่อขนาดเล็ก (Small Bore)' },
    { code: 'TH', name: 'Threaded (เกลียว)', desc: 'ขันเกลียวไม่ต้องเชื่อม ใช้กับระบบ Utility / Air ความดันต่ำ' },
    { code: 'BL', name: 'Blind Flange (BL)', desc: 'แผ่นตันไม่มีรูกลาง ใช้ปิดปลายท่อหรือจุดเตรียมขยายในอนาคต' },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={2} label="5 ชนิดของหน้าแปลน (Flange Types — 3D Hardware)" />
      <div style={{ position: 'absolute', top: 100, left: 52, right: 52, bottom: 100, display: 'grid', gridTemplateColumns: '600px 1fr', gap: 34, alignItems: 'center' }}>
        <Viewport3D title={`3D FLANGE TYPE: ${types[typeIndex].name.toUpperCase()}`} badge={types[typeIndex].code} width={600} height={640}>
          <ThreeCanvas width={600} height={600} camera={{ fov: 36 }}>
            <CameraRig position={[Math.cos(orbit) * 5.8, 1.8, Math.sin(orbit) * 5.8]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <FlangeTypeShowcase3D typeIndex={typeIndex} />
          </ThreeCanvas>
        </Viewport3D>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {types.map((t, idx) => {
            const active = idx === typeIndex;
            return (
              <div
                key={t.code}
                style={{
                  background: active ? COLORS.orangeSoft : COLORS.white,
                  border: active ? `2.5px solid ${COLORS.orange}` : `1.5px solid ${COLORS.border}`,
                  borderRadius: 16,
                  padding: '16px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  opacity: active ? 1 : 0.65,
                }}
              >
                <div style={{ width: 52, height: 46, borderRadius: 12, background: active ? COLORS.orange : COLORS.navyDark, color: COLORS.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontWeight: 800, fontSize: 18, flexShrink: 0 }}>
                  {t.code}
                </div>
                <div>
                  <div style={{ fontSize: 21, fontWeight: 800, color: COLORS.navy }}>{t.name}</div>
                  <div style={{ fontSize: 16, color: active ? '#9A3412' : COLORS.slate, paddingTop: 2, paddingBottom: 2 }}>{t.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

const S06FlangeFaces: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beats.s06_flange_faces;
  const thresholds = [beatFrame(b.rf), beatFrame(b.ff), beatFrame(b.rtj)];
  let faceIndex = 0;
  for (let i = 0; i < thresholds.length; i++) {
    if (frame >= thresholds[i]) faceIndex = i;
  }
  const orbit = interpolate(frame, [0, durFrames], [0.35, 1.35]);

  const faces = [
    { code: 'RF', name: 'Raised Face (RF)', spec: '1.5 mm (Class 150/300) • 6.35 mm (Class 600+)', desc: 'หน้าสัมผัสนูนขึ้น นิยมใช้งานมากที่สุด ช่วยรวมแรงกดลงบนปะเก็น' },
    { code: 'FF', name: 'Flat Face (FF)', spec: 'Full Face Contact', desc: 'หน้าเรียบเสมอทั้งแผ่น ใช้คู่กับปะเก็นเต็มหน้า ป้องกันแรงดัดขอบหน้าแปลน' },
    { code: 'RTJ', name: 'Ring Type Joint (RTJ)', spec: 'Machined Metal Ring Groove', desc: 'มีร่องวงแหวนสำหรับปะเก็นโลหะ เหมาะกับงานความดันและอุณหภูมิสูงมาก' },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={2} label="3 ชนิดหน้าสัมผัส (Flange Face Seating Types)" />
      <div style={{ position: 'absolute', top: 100, left: 52, right: 52, bottom: 100, display: 'grid', gridTemplateColumns: '600px 1fr', gap: 34, alignItems: 'center' }}>
        <Viewport3D title={`3D FACE PROFILE: ${faces[faceIndex].name.toUpperCase()}`} badge={faces[faceIndex].code} width={600} height={640}>
          <ThreeCanvas width={600} height={600} camera={{ fov: 35 }}>
            <CameraRig position={[Math.cos(orbit) * 5.2, 1.4, Math.sin(orbit) * 5.2]} lookAt={[0.2, 0, 0]} />
            <IndustrialStudio3D />
            <FlangeFaceShowcase3D faceIndex={faceIndex} />
          </ThreeCanvas>
        </Viewport3D>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {faces.map((f, idx) => {
            const active = idx === faceIndex;
            return (
              <div
                key={f.code}
                style={{
                  background: active ? COLORS.white : '#F8FAFC',
                  border: active ? `3px solid ${COLORS.orange}` : `1.5px solid ${COLORS.border}`,
                  borderRadius: 18,
                  padding: '22px 26px',
                  boxShadow: active ? '0 16px 34px rgba(249,115,22,0.14)' : 'none',
                  opacity: active ? 1 : 0.58,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 24, fontWeight: 800, color: COLORS.navy }}>{f.name}</span>
                  <span style={{ background: active ? COLORS.orange : COLORS.navyDark, color: COLORS.white, padding: '5px 14px', borderRadius: 8, fontFamily: FONT_MONO, fontWeight: 800, fontSize: 14 }}>
                    {f.spec}
                  </span>
                </div>
                <div style={{ fontSize: 18, color: COLORS.slate, marginTop: 10, lineHeight: 1.55, paddingTop: 4, paddingBottom: 4 }}>{f.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

const S07FlangeCode: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const orbit = interpolate(frame, [0, 620], [0.4, 1.8]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={2} label="วิธีอ่าน Code บนขอบหน้าแปลน (ASME B16.5 Marking)" />
      <div style={{ position: 'absolute', top: 100, left: 52, right: 52, bottom: 100, display: 'grid', gridTemplateColumns: '520px 1fr', gap: 32, alignItems: 'center' }}>
        <Viewport3D title='10" WN RTJ 900 XS B16.5 • 3D STAMPED RIM' badge="RIM CODE" width={520} height={640}>
          <ThreeCanvas width={520} height={600} camera={{ fov: 35 }}>
            <CameraRig position={[Math.cos(orbit) * 5.6, 1.2, Math.sin(orbit) * 5.6]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <StampedCodeFlange3D />
          </ThreeCanvas>
        </Viewport3D>
        <FlangeCodeBoard
          tokenFrames={[
            beatFrame(beats.s07_flange_code.t0),
            beatFrame(beats.s07_flange_code.t1),
            beatFrame(beats.s07_flange_code.t2),
            beatFrame(beats.s07_flange_code.t3),
            beatFrame(beats.s07_flange_code.t4),
            beatFrame(beats.s07_flange_code.t5),
            beatFrame(beats.s07_flange_code.t6),
          ]}
        />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  CHAPTER 3 SCENES (S08, S09, S10)                                          */
/* -------------------------------------------------------------------------- */
const S08AlignmentOverview: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards = [
    { no: '01', name: 'Centerline High / Low', tol: '≤ 1.5 mm (1/16")', desc: 'วัดระยะเยื้องที่ 4 มุมรอบขอบ OD ห่างกัน 90° ยึดค่าสูงสุด' },
    { no: '02', name: 'Parallelism (ความขนาน)', tol: '≤ 0.8 mm (1/32")', desc: 'ผลต่างช่องว่างที่กว้างสุดและแคบสุด 2 ฝั่งตรงข้ามกัน' },
    { no: '03', name: 'Rotational Two-Hole', tol: '≤ 3.0 mm', desc: 'แนวรูโบลต์หน้าแปลน 2 ฝั่งเยื้องหมุนไม่เกิน 3 mm' },
    { no: '04', name: 'Excessive Spacing / Gap', tol: '≤ 3.0 mm', desc: 'ระยะช่องว่างหน้าแปลนขณะใส่ปะเก็นเพื่อให้บีบอัดสม่ำเสมอ' },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={3} label="ASME PCC-1 Appendix E — 4 เกณฑ์การตั้งแนวหน้าแปลน" />
      <div style={{ position: 'absolute', top: 108, left: 60, right: 60, bottom: 108, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, alignContent: 'center' }}>
        {cards.map((c, idx) => {
          const b = beats.s08_alignment_overview;
          const cardFrames = [beatFrame(b.p1), beatFrame(b.p2), beatFrame(b.p3), beatFrame(b.p4)];
          const s = spring({ frame: frame - cardFrames[idx], fps, config: { damping: 15 } });
          return (
            <div
              key={c.no}
              style={{
                background: COLORS.white,
                borderRadius: 20,
                border: `2.5px solid ${idx < 2 ? COLORS.orange : COLORS.blue}`,
                padding: '26px 28px',
                boxShadow: '0 16px 36px rgba(15,23,42,0.08)',
                opacity: s,
                transform: `translateY(${(1 - s) * 24}px)`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: idx < 2 ? COLORS.orange : COLORS.blue }}>
                  PARAMETER {c.no}
                </span>
                <span style={{ background: idx < 2 ? COLORS.orange : COLORS.navyDark, color: COLORS.white, padding: '6px 14px', borderRadius: 10, fontFamily: FONT_MONO, fontWeight: 800, fontSize: 18 }}>
                  {c.tol}
                </span>
              </div>
              <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.navy, marginTop: 10 }}>{c.name}</div>
              <div style={{ fontSize: 18, color: COLORS.slate, marginTop: 8, lineHeight: 1.55, paddingTop: 4, paddingBottom: 4 }}>{c.desc}</div>
            </div>
          );
        })}
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

const S09TwoHole: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const align = interpolate(
    frame,
    [beatFrame(beats.s09_two_hole.align_start), beatFrame(beats.s09_two_hole.align_done)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const ok = align > 0.9;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={3} label="เกณฑ์ที่ 3: Rotational Two-Hole Alignment (≤ 3 mm)" />
      <div style={{ position: 'absolute', top: 100, left: 52, right: 52, bottom: 100, display: 'grid', gridTemplateColumns: '640px 1fr', gap: 34, alignItems: 'center' }}>
        <Viewport3D title="3D BOLT-HOLE ROTATIONAL ALIGNMENT" badge={ok ? 'ALIGNED ✓' : 'MISALIGNED'} width={640} height={640}>
          <ThreeCanvas width={640} height={600} camera={{ fov: 36 }}>
            <CameraRig position={[4.5, 1.8, 4.8]} lookAt={[0, 0.3, 0]} />
            <IndustrialStudio3D />
            <TwoHoleAlignment3D alignProgress={align} />
          </ThreeCanvas>
        </Viewport3D>

        <div style={{ background: COLORS.white, borderRadius: 20, border: `3px solid ${ok ? COLORS.green : COLORS.blue}`, padding: '32px 34px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: COLORS.blue }}>ASME PCC-1 APPENDIX E</span>
            <span style={{ background: ok ? COLORS.green : COLORS.blue, color: COLORS.white, padding: '8px 18px', borderRadius: 10, fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800 }}>
              ≤ 3.0 mm
            </span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.navy }}>Rotational Two-Hole Alignment</div>
          <p style={{ fontSize: 20, color: COLORS.slate, lineHeight: 1.6, paddingTop: 4, paddingBottom: 4 }}>
            ตรวจสอบแนวรูโบลต์ของหน้าแปลนทั้ง 2 ฝั่งด้วย <strong>ฉากเหล็ก</strong> ทาบที่ขอบรูโบลต์ ยอมให้บิดเยื้องกันได้ไม่เกิน{' '}
            <strong>3 มิลลิเมตร</strong> เพื่อให้สอดสตัดโบลต์เข้าได้อย่างอิสระ ไม่ฝืนเกลียว
          </p>
          <div style={{ background: ok ? COLORS.greenSoft : COLORS.blueSoft, border: `2px solid ${ok ? COLORS.green : COLORS.blue}`, borderRadius: 14, padding: '16px 20px', fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: ok ? '#047857' : COLORS.navy }}>
            {ok ? '✓ รูโบลต์ตรงแนว สอด Stud Bolt ได้อิสระ (PASSED)' : 'กำลังปรับหมุนแนวรูโบลต์เข้าสู่เกณฑ์ ≤ 3 mm…'}
          </div>
        </div>
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

const S10FlangeGap: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const close = interpolate(
    frame,
    [beatFrame(beats.s10_flange_gap.close_start), beatFrame(beats.s10_flange_gap.close_done)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const ok = close > 0.85;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={3} label="เกณฑ์ที่ 4: Excessive Spacing / Flange Gap (≤ 3 mm)" />
      <div style={{ position: 'absolute', top: 100, left: 52, right: 52, bottom: 100, display: 'grid', gridTemplateColumns: '640px 1fr', gap: 34, alignItems: 'center' }}>
        <Viewport3D title="3D FLANGE SPACING & GASKET COMPRESSION" badge={ok ? 'GAP ≤ 3 mm ✓' : 'EXCESSIVE GAP'} width={640} height={640}>
          <ThreeCanvas width={640} height={600} camera={{ fov: 36 }}>
            <CameraRig position={[0, 1.2, 7.6]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <ExcessiveGap3D closeProgress={close} />
          </ThreeCanvas>
        </Viewport3D>

        <div style={{ background: COLORS.white, borderRadius: 20, border: `3px solid ${ok ? COLORS.green : COLORS.orange}`, padding: '32px 34px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: COLORS.orange }}>ASME PCC-1 APPENDIX E</span>
            <span style={{ background: ok ? COLORS.green : COLORS.orange, color: COLORS.white, padding: '8px 18px', borderRadius: 10, fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800 }}>
              ≤ 3.0 mm
            </span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.navy }}>Excessive Spacing / Flange Gap</div>
          <p style={{ fontSize: 20, color: COLORS.slate, lineHeight: 1.6, paddingTop: 4, paddingBottom: 4 }}>
            ช่องว่างระหว่างหน้าแปลนขณะใส่ปะเก็นต้องไม่เกิน <strong>3 มิลลิเมตร</strong> เพื่อไม่ให้โบลต์ต้องออกแรงดึงท่อเกินความจำเป็น และให้ปะเก็นได้รับแรงบีบอัดอย่างสม่ำเสมอทั่วทั้งวง
          </p>
          <div style={{ background: ok ? COLORS.greenSoft : COLORS.orangeSoft, border: `2px solid ${ok ? COLORS.green : COLORS.orange}`, borderRadius: 14, padding: '16px 20px', fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: ok ? '#047857' : '#9A3412' }}>
            {ok ? '✓ ช่องว่างเหมาะสม ปะเก็นบีบอัดสม่ำเสมอ (PASSED)' : '⚠ ช่องว่างกว้างเกินไป เสี่ยงแรงกดปะเก็นไม่เท่ากัน'}
          </div>
        </div>
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  CHAPTER 4 SCENES (S11, S12)                                               */
/* -------------------------------------------------------------------------- */
const S11SurfaceCleaning: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const showDamage = frame >= beatFrame(beats.s11_surface_cleaning.damage);
  const orbit = interpolate(frame, [0, durFrames], [0.25, 0.95]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={4} label="การทำความสะอาดผิวหน้าแปลน & เทคนิค Fingernail Test" />
      <div style={{ position: 'absolute', top: 100, left: 52, right: 52, bottom: 100, display: 'grid', gridTemplateColumns: '560px 1fr', gap: 34, alignItems: 'center' }}>
        <Viewport3D
          title={showDamage ? 'DEFECT DETECTED: SCRATCH / PITTING' : 'CLEAN GASKET SEATING SURFACE'}
          badge={showDamage ? 'FAIL — REPORT' : 'GOOD CONDITION'}
          width={560}
          height={640}
        >
          <ThreeCanvas width={560} height={600} camera={{ fov: 34 }}>
            <CameraRig position={[Math.cos(orbit) * 4.8, 0.9, Math.sin(orbit) * 4.8]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <SurfaceCondition3D showDamage={showDamage} />
          </ThreeCanvas>
        </Viewport3D>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ background: COLORS.white, borderRadius: 18, border: `2px solid ${COLORS.blue}`, padding: '22px 26px' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: COLORS.blue }}>FLANGE CLEANING RULES</div>
            <ul style={{ marginTop: 10, paddingLeft: 22, fontSize: 19, color: COLORS.navy, lineHeight: 1.65 }}>
              <li>หน้าแปลนต้องสะอาด ไม่มีคราบปะเก็นเก่า สนิม หรือรอยหลุม</li>
              <li>หน้าแปลนสแตนเลสต้องใช้ <strong>แปรงลวดสแตนเลสเท่านั้น</strong></li>
              <li>หากจำเป็นต้องใช้สารเคมีทำความสะอาด ต้องแจ้ง <strong>Job Owner</strong> ก่อนทุกครั้ง</li>
              <li><strong>ห้ามขัดหรือเจียรเฉพาะจุด</strong> (Do not locally polish / grind)</li>
            </ul>
          </div>

          <div style={{ background: showDamage ? COLORS.redSoft : COLORS.amberSoft, border: `2.5px solid ${showDamage ? COLORS.red : COLORS.amber}`, borderRadius: 18, padding: '22px 26px' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: showDamage ? '#991B1B' : '#92400E' }}>
              FIELD TRICK • FINGERNAIL TEST
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.navy, marginTop: 6 }}>
              ใช้เล็บลูบผ่านรอยขีดบนหน้าสัมผัสปะเก็น
            </div>
            <div style={{ fontSize: 18, color: showDamage ? '#991B1B' : '#92400E', marginTop: 6, lineHeight: 1.55, paddingTop: 2, paddingBottom: 2 }}>
              หาก <strong>เล็บสะดุด</strong> ถือว่าผิวหน้าแปลนไม่ผ่านเกณฑ์ ห้ามประกอบต่อ ให้แจ้ง <strong>Job Owner / Inspector</strong> ทันที
            </div>
          </div>
        </div>
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

const S12Roughness: React.FC<{ subtitle: string }> = ({ subtitle }) => (
  <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
    <LightBlueprintBg />
    <EpisodeHeader chapter={4} label="ค่าความหยาบผิวหน้าแปลนตามมาตรฐาน ASME PCC-1 Table 1" />
    <div style={{ position: 'absolute', top: 104, left: 60, right: 60, bottom: 104, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <RoughnessTableBoard
        softFrame={beatFrame(beats.s12_roughness_table.soft)}
        metalFrame={beatFrame(beats.s12_roughness_table.metal)}
        defectFrame={beatFrame(beats.s12_roughness_table.defect)}
      />
    </div>
    <EpisodeSubtitle text={subtitle} />
  </AbsoluteFill>
);

/* -------------------------------------------------------------------------- */
/*  CHAPTER 5 SCENES (S13–S17: Hybrid 2D+3D Pilot Integrated Seamlessly)      */
/* -------------------------------------------------------------------------- */
const S13Isolation: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spadeSlide = spring({ frame: frame - 15, fps, config: { damping: 16 } });
  const spadeY = interpolate(spadeSlide, [0, 1], [3.0, 0]);
  const orbit = interpolate(frame, [0, durFrames], [0.65, 1.3]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={5} label="เอกสารที่จำเป็น 1/3 — Isolation Blind List" />
      <div style={{ position: 'absolute', top: 98, left: 52, right: 52, bottom: 98, display: 'grid', gridTemplateColumns: '560px 1fr', gap: 34, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Viewport3D title="ISOLATION SPADE / BLIND INSERTION" badge="3D HARDWARE" width={560} height={470}>
            <ThreeCanvas width={560} height={430} camera={{ fov: 38 }}>
              <CameraRig position={[Math.cos(orbit) * 6.8, 1.8, Math.sin(orbit) * 6.8]} lookAt={[0, 0.35, 0]} />
              <IndustrialStudio3D />
              <WeldNeckFlange3D side="left" position={[-0.45, 0, 0]} />
              <WeldNeckFlange3D side="right" position={[0.45, 0, 0]} />
              <IsolationSpade3D position={[0, spadeY, 0]} />
            </ThreeCanvas>
          </Viewport3D>
          <div style={{ background: COLORS.white, borderRadius: 16, border: `2px solid ${COLORS.border}`, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 16, height: 182, overflow: 'hidden' }}>
            <div style={{ width: 132, height: 170, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', flexShrink: 0 }}>
              <EngineerAvatar scale={0.45} gesturing />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: COLORS.orange, fontFamily: FONT_MONO }}>DOCUMENT 01 • FIELD CHECK</div>
              <div style={{ fontSize: 19, fontWeight: 800, color: COLORS.navy, marginTop: 4 }}>ตรวจตำแหน่ง จำนวน ขนาด &amp; Class Rating</div>
              <div style={{ fontSize: 15, color: COLORS.slate, marginTop: 4 }}>เทียบแท็ก Spade หน้างานกับ Isolation Control Sheet</div>
            </div>
          </div>
        </div>
        <IsolationSheetCard />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

const S14Iso: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const expStart = beatFrame(beats.s14_iso_drawing.explode);
  const explode = interpolate(frame, [expStart - 30, expStart + 65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const orbit = interpolate(frame, [0, durFrames], [0.55, 1.45]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={5} label="เอกสารที่จำเป็น 2/3 — Piping Isometric Drawing (ISO)" />
      <div style={{ position: 'absolute', top: 98, left: 52, right: 52, bottom: 98, display: 'grid', gridTemplateColumns: '560px 1fr', gap: 32, alignItems: 'center' }}>
        <Viewport3D title='36" × 150# SERIES-B (304L) • EXPLODED VIEW' badge="3D BOM" width={560} height={660}>
          <ThreeCanvas width={560} height={620} camera={{ fov: 42 }}>
            <CameraRig position={[Math.cos(orbit) * 8.6, 2.4, Math.sin(orbit) * 8.6]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <WeldNeckFlange3D side="left" position={[-0.12 - explode * 1.25, 0, 0]} highlight={explode > 0.3 && frame < 200} highlightColor="#38BDF8" />
            <WeldNeckFlange3D side="right" position={[0.12 + explode * 1.25, 0, 0]} highlight={explode > 0.3 && frame < 200} highlightColor="#38BDF8" />
            <SpiralWoundGasket3D position={[-explode * 0.38, 0, 0]} highlight={explode > 0.4} />
            <IsolationSpade3D position={[explode * 0.38, 0, 0]} />
            <StudBoltRing3D explode={explode} highlightBolts={explode > 0.5} />
          </ThreeCanvas>
        </Viewport3D>
        <IsoDrawingCard alertFrame={beatFrame(beats.s14_iso_drawing.job_owner)} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

const S15CheckSheet: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const rawStep = Math.floor(interpolate(frame, [15, Math.floor(durFrames * 0.72)], [1, 7], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const activeItem = rawStep >= 7 ? 1 : rawStep;
  const orbit = interpolate(frame, [0, durFrames], [0.45, 2.2]);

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
      <EpisodeHeader chapter={5} label="เอกสารที่จำเป็น 3/3 — Flange Assembly Check Sheet" />
      <div style={{ position: 'absolute', top: 98, left: 52, right: 52, bottom: 98, display: 'grid', gridTemplateColumns: '560px 1fr', gap: 32, alignItems: 'center' }}>
        <Viewport3D title={`ACTIVE 3D INSPECTION ZONE: ITEM ${activeItem}`} badge="3D SYNC" width={560} height={660}>
          <ThreeCanvas width={560} height={620} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(orbit) * 6.9, 1.9, Math.sin(orbit) * 6.9]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <WeldNeckFlange3D side="left" position={[-0.08, 0, 0]} highlight={activeItem === 1} highlightColor="#F97316" />
            <WeldNeckFlange3D side="right" position={[0.08, 0, 0]} highlight={activeItem === 1} highlightColor="#F97316" />
            <SpiralWoundGasket3D highlight={activeItem === 2} />
            <StudBoltRing3D highlightBolts={activeItem === 3} highlightEnds={activeItem === 4} torqueGlow={activeItem === 6} />
            <GroundingStrap3D highlight={activeItem === 5} />
          </ThreeCanvas>
        </Viewport3D>

        <div style={{ background: COLORS.white, borderRadius: 20, border: `2px solid ${COLORS.border}`, overflow: 'hidden', boxShadow: '0 20px 45px rgba(15,23,42,0.08)' }}>
          <div style={{ background: COLORS.navyDark, color: COLORS.white, padding: '18px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 13, letterSpacing: 2, color: COLORS.blueBright, fontWeight: 700, fontFamily: FONT_MONO }}>DOCUMENT 03 • ASME PCC-1 RECORD</div>
              <div style={{ fontSize: 25, fontWeight: 800, marginTop: 2 }}>Flange Assembly Final Inspection Sheet</div>
            </div>
            <div style={{ background: 'rgba(16,185,129,0.18)', border: `1.5px solid ${COLORS.green}`, color: '#6EE7B7', padding: '7px 14px', borderRadius: 8, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700 }}>
              JOINT CHECKER
            </div>
          </div>
          <div style={{ padding: '18px 24px 24px', display: 'flex', flexDirection: 'column', gap: 11 }}>
            {items.map((it) => {
              const active = it.no === activeItem;
              return (
                <div key={it.no} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '13px 18px', borderRadius: 12, background: active ? COLORS.orangeSoft : '#F8FAFC', border: active ? `2.5px solid ${COLORS.orange}` : '1px solid #E2E8F0', opacity: active ? 1 : 0.65 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: active ? COLORS.orange : COLORS.navy, color: COLORS.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontFamily: FONT_MONO, fontSize: 17, flexShrink: 0 }}>
                    {it.no}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.navy }}>{it.name}</div>
                    <div style={{ fontSize: 14, color: active ? '#C2410C' : COLORS.slate, fontFamily: FONT_MONO, marginTop: 2 }}>{it.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

const S16Centerline: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fourFrame = beatFrame(beats.s16_centerline.four_angles);
  const valFrame = beatFrame(beats.s16_centerline.val_05);
  const viewBlend = interpolate(frame, [fourFrame - 45, fourFrame + 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const camX = interpolate(viewBlend, [0, 1], [0.0, 7.8]);
  const camY = interpolate(viewBlend, [0, 1], [1.35, 0.55]);
  const camZ = interpolate(viewBlend, [0, 1], [7.2, 1.8]);
  const rulerDrop = spring({ frame: frame - 25, fps, config: { damping: 16 } });
  const rulerY = interpolate(rulerDrop, [0, 1], [3.3, 2.02]);
  const probeStep = Math.floor(interpolate(frame, [fourFrame, valFrame + 30], [0, 4], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  const probes = [
    { deg: 0, label: '0° : 0.2 mm', max: false },
    { deg: 90, label: '90° : 0.5 mm MAX', max: true },
    { deg: 180, label: '180° : 0.1 mm', max: false },
    { deg: 270, label: '270° : 0.3 mm', max: false },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={5} label="Joint Checker Trick Point — 1. Centerline High / Low (≤ 1.5 mm)" />
      <div style={{ position: 'absolute', top: 96, left: 52, right: 52, bottom: 96, display: 'grid', gridTemplateColumns: '520px 1fr', gap: 28, alignItems: 'stretch' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ background: COLORS.navyDark, color: COLORS.white, borderRadius: 18, padding: '20px 22px', display: 'flex', alignItems: 'center', gap: 16 }}>
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none" style={{ flexShrink: 0 }}>
              <circle cx="32" cy="32" r="28" stroke="#F97316" strokeWidth="4" />
              <circle cx="32" cy="32" r="18" stroke="#38BDF8" strokeWidth="4" />
              <circle cx="32" cy="32" r="7" fill="#F97316" />
              <line x1="32" y1="32" x2="56" y2="8" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            <div>
              <div style={{ fontSize: 12, color: COLORS.blueBright, fontWeight: 700, fontFamily: FONT_MONO }}>ITEM 1A • FLANGE ALIGNMENT</div>
              <div style={{ fontSize: 25, fontWeight: 800 }}>Joint Checker Trick Point</div>
            </div>
          </div>

          <div style={{ background: COLORS.white, borderRadius: 18, padding: '22px 24px', border: `3px solid ${COLORS.orange}`, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy }}>1. Centerline High / Low</span>
                <span style={{ background: COLORS.orange, color: COLORS.white, padding: '5px 12px', borderRadius: 8, fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800 }}>≤ 1.5 mm</span>
              </div>
              <p style={{ fontSize: 17, color: COLORS.slate, marginTop: 12, lineHeight: 1.55, paddingTop: 4, paddingBottom: 4 }}>
                วางไม้บรรทัดเหล็กทาบขอบ OD หน้าแปลน วัดระยะเยื้องครบ <strong>4 มุม ห่างกัน 90°</strong> และยึด <strong>ค่าที่มากที่สุด</strong>
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {probes.map((p, idx) => {
                const lit = viewBlend > 0.3 && probeStep >= idx;
                return (
                  <div key={p.deg} style={{ padding: '11px 14px', borderRadius: 10, background: p.max && lit ? COLORS.orangeSoft : '#F8FAFC', border: p.max && lit ? `2px solid ${COLORS.orange}` : `1px solid ${COLORS.border}`, fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: p.max && lit ? '#C2410C' : lit ? COLORS.blue : COLORS.slateLight }}>
                    {p.label}
                  </div>
                );
              })}
            </div>
            <div style={{ padding: '10px 14px', borderRadius: 10, background: COLORS.greenSoft, border: `1.5px solid ${COLORS.green}`, color: '#047857', fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800 }}>
              Actual Max: 0.5 mm ≤ 1.5 mm ✓
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, justifyContent: 'space-between' }}>
          <InspectionRowCard activeField="centerline" showCenterlineVal={frame >= valFrame} showParallelismVal={false} showPassed={false} />
          <Viewport3D title="3D MACRO — STEEL RULER ON OD STEP & 4 × 90° AXIAL CHECK" badge={viewBlend > 0.5 ? '4 × 90° VIEW' : 'MACRO SIDE VIEW'} width={1268} height={480}>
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
                    <meshStandardMaterial color={p.max && lit ? '#F97316' : lit ? '#38BDF8' : '#334155'} emissive={p.max && lit ? '#F97316' : lit ? '#38BDF8' : '#000000'} emissiveIntensity={lit ? 1.1 : 0} />
                  </mesh>
                );
              })}
            </ThreeCanvas>
          </Viewport3D>
        </div>
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

const S17Parallelism: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const alignStart = beatFrame(beats.s17_parallelism.align_start);
  const val00Frame = beatFrame(beats.s17_parallelism.val_00);
  const passedFrame = beatFrame(beats.s17_parallelism.passed);
  const align = interpolate(frame, [alignStart, val00Frame], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const tiltRad = interpolate(align, [0, 1], [-0.14, 0]);
  const diffVal = (0.6 * (1 - align)).toFixed(1);
  const passed = frame >= passedFrame;
  const gaugeY = interpolate(frame, [30, Math.floor(alignStart * 0.55), alignStart], [1.95, 1.95, -1.95], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const gaugeRotZ = gaugeY > 0 ? 0 : Math.PI;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <LightBlueprintBg />
      <EpisodeHeader chapter={5} label="Joint Checker Trick Point — 2. Parallelism (≤ 0.8 mm → PASSED)" />
      <div style={{ position: 'absolute', top: 96, left: 52, right: 52, bottom: 96, display: 'grid', gridTemplateColumns: '520px 1fr', gap: 28, alignItems: 'stretch' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ background: COLORS.greenSoft, borderRadius: 16, padding: '16px 20px', border: `2px solid ${COLORS.green}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.navy }}>1. Centerline High / Low</div>
              <div style={{ fontSize: 14, color: '#047857', fontFamily: FONT_MONO, fontWeight: 700 }}>Actual: 0.5 mm (≤ 1.5 mm)</div>
            </div>
            <span style={{ background: COLORS.green, color: COLORS.white, padding: '5px 12px', borderRadius: 8, fontFamily: FONT_MONO, fontWeight: 800 }}>✓ OK</span>
          </div>

          <div style={{ background: COLORS.white, borderRadius: 18, padding: '22px 24px', border: `3px solid ${passed ? COLORS.green : COLORS.orange}`, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy }}>2. Parallelism (ความขนาน)</span>
                <span style={{ background: passed ? COLORS.green : COLORS.orange, color: COLORS.white, padding: '5px 12px', borderRadius: 8, fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800 }}>≤ 0.8 mm</span>
              </div>
              <p style={{ fontSize: 17, color: COLORS.slate, marginTop: 12, lineHeight: 1.55, paddingTop: 4, paddingBottom: 4 }}>
                วัดระยะช่องว่างที่ <strong>กว้างสุด (G_max)</strong> และ <strong>แคบสุด (G_min)</strong> ของหน้าแปลน 2 ฝั่งตรงข้ามกัน
              </p>
              <div style={{ marginTop: 16, background: COLORS.navyDark, color: COLORS.blueBright, padding: '14px 16px', borderRadius: 12, fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, textAlign: 'center' }}>
                | G_max − G_min | ≤ 0.8 mm
              </div>
            </div>

            <div style={{ background: passed ? COLORS.greenSoft : COLORS.orangeSoft, border: `2px solid ${passed ? COLORS.green : COLORS.orange}`, borderRadius: 14, padding: '16px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.slate, fontFamily: FONT_MONO }}>LIVE GAP DIFFERENCE</div>
                <div style={{ fontSize: 36, fontWeight: 800, fontFamily: FONT_MONO, color: passed ? '#047857' : '#C2410C' }}>{passed ? '0.0 mm ✓' : `${diffVal} mm`}</div>
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: passed ? '#047857' : '#9A3412', maxWidth: 180, textAlign: 'right' }}>
                {passed ? 'หน้าแปลนขนานสมบูรณ์ ผ่านเกณฑ์!' : 'กำลังปรับแนวความขนาน'}
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, justifyContent: 'space-between' }}>
          <InspectionRowCard activeField="parallelism" showCenterlineVal={true} showParallelismVal={passed} showPassed={passed} />
          <Viewport3D title="3D GAP MEASUREMENT — G_max VS G_min LIVE ALIGNMENT" badge={passed ? 'ALIGNED 0.0 mm ✓' : 'MEASURING GAP'} width={1268} height={480}>
            <ThreeCanvas width={1268} height={440} camera={{ fov: 36 }}>
              <CameraRig position={[0, 0.3, 7.6]} lookAt={[0, 0, 0]} />
              <IndustrialStudio3D />
              <WeldNeckFlange3D side="left" position={[-0.36, 0, 0]} />
              <group position={[0.36, -1.7, 0]} rotation={[0, 0, tiltRad]}>
                <WeldNeckFlange3D side="right" position={[0, 1.7, 0]} steelColor={passed ? '#34D399' : '#7CC4FA'} highlight={passed} highlightColor="#10B981" />
              </group>
              {!passed && <TaperGauge3D position={[0.02, gaugeY, 0.2]} rotation={[0, 0, gaugeRotZ]} />}
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[0.12, 3.3, 0.12]} />
                <meshStandardMaterial color={passed ? '#10B981' : '#EF4444'} emissive={passed ? '#10B981' : '#EF4444'} emissiveIntensity={passed ? 1.2 : 0.7} transparent opacity={0.55} />
              </mesh>
            </ThreeCanvas>
          </Viewport3D>
        </div>
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  MASTER FULL EPISODE COMPOSITION (17 Scenes, 5 Chapters)                   */
/* -------------------------------------------------------------------------- */
export const JointIntegrityPart1Full: React.FC = () => {
  let cursor = 0;
  const scenes = timingsFull.map((s) => {
    const start = cursor;
    cursor += s.durationInFrames;
    return { ...s, start };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgLight }}>
      {/* Clean Industrial Training Mix: Gentle Corporate Ambient BGM Bed tucked at ~-30dB */}
      <Audio src={staticFile('audio_fx/bgm_bed.mp3')} volume={0.42} loop />

      {scenes.map((s, idx) => (
        <Sequence key={s.id} from={s.start} durationInFrames={s.durationInFrames}>
          {/* Charon Voiceover (-16 LUFS Hero) */}
          <Sequence from={6}>
            <Audio src={staticFile(s.audioFile)} volume={1.0} />
          </Sequence>

          {/* Subtle transition whoosh on scene cuts */}
          {idx > 0 && (
            <Sequence from={0} durationInFrames={15}>
              <Audio src={staticFile('audio_fx/whoosh_soft.mp3')} volume={0.45} />
            </Sequence>
          )}

          {/* Subtle milestone SFX locked to exact spoken beats */}
          {s.id === 's02_case_study' && (
            <Sequence from={beatFrame(beats.s02_case_study.case1)} durationInFrames={20}>
              <Audio src={staticFile('audio_fx/warn_chime.mp3')} volume={0.45} />
            </Sequence>
          )}
          {s.id === 's11_surface_cleaning' && (
            <Sequence from={beatFrame(beats.s11_surface_cleaning.damage)} durationInFrames={20}>
              <Audio src={staticFile('audio_fx/warn_chime.mp3')} volume={0.45} />
            </Sequence>
          )}
          {s.id === 's14_iso_drawing' && (
            <Sequence from={beatFrame(beats.s14_iso_drawing.job_owner)} durationInFrames={20}>
              <Audio src={staticFile('audio_fx/warn_chime.mp3')} volume={0.45} />
            </Sequence>
          )}
          {s.id === 's17_parallelism' && (
            <Sequence from={beatFrame(beats.s17_parallelism.passed)} durationInFrames={25}>
              <Audio src={staticFile('audio_fx/passed_chime.mp3')} volume={0.65} />
            </Sequence>
          )}

          {s.id === 's01_intro' && <S01Intro subtitle={s.subtitle} />}
          {s.id === 's02_case_study' && <S02CaseStudy subtitle={s.subtitle} />}
          {s.id === 's03_roadmap_roles' && <S03Roadmap subtitle={s.subtitle} />}
          {s.id === 's04_standards' && <S04Standards subtitle={s.subtitle} />}
          {s.id === 's05_flange_types' && <S05FlangeTypes subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 's06_flange_faces' && <S06FlangeFaces subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 's07_flange_code' && <S07FlangeCode subtitle={s.subtitle} />}
          {s.id === 's08_alignment_overview' && <S08AlignmentOverview subtitle={s.subtitle} />}
          {s.id === 's09_two_hole' && <S09TwoHole subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 's10_flange_gap' && <S10FlangeGap subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 's11_surface_cleaning' && <S11SurfaceCleaning subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 's12_roughness_table' && <S12Roughness subtitle={s.subtitle} />}
          {s.id === 's13_isolation_blind' && <S13Isolation subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 's14_iso_drawing' && <S14Iso subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 's15_check_sheet' && <S15CheckSheet subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 's16_centerline' && <S16Centerline subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 's17_parallelism' && <S17Parallelism subtitle={s.subtitle} durFrames={s.durationInFrames} />}

          <DocControlFooter dark={s.id === 's01_intro'} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
