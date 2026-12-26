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
import timingsPart4 from './timings_part4.json';
import beatsPart4 from './beats_part4.json';
import { COLORS, FONT_MONO, FONT_SANS } from './theme';
import { EngineerAvatar } from './components/EngineerAvatar';
import {
  ClampingForceBoard,
  DocsAndWorkflowBoard,
  FieldPreTorqueBoard,
  FlangeGapPointsBoard,
  FourRoundsChartBoard,
  Gcrp10ColorTableBoard,
  Part4JointCheckerFinalBoard,
  StarPatternDiagramBoard,
} from './components/Part4Boards';
import { IndustrialStudio3D } from './components3d/FlangeHardware';
import {
  ClampingForceCutaway3D,
  FlangeGapMultiPoint3D,
  Gcrp10ToolsShowcase3D,
  JointCheckerFinalTest3D,
  StarPatternFlange3D,
  TorqueFlangeHero3D,
} from './components3d/Part4Hardware';

const beatFrame = (sec: number) => Math.max(0, Math.round(sec * 30) + 6);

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

const EpisodeHeaderPart4: React.FC<{ chapter: number; label: string }> = ({ chapter, label }) => (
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
          JOINT INTEGRITY PART 4/4 • CHAPTER {chapter} OF 4
        </div>
        <div style={{ fontSize: 21, fontWeight: 800, color: COLORS.navy, paddingTop: 2, paddingBottom: 2 }}>{label}</div>
      </div>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {[1, 2, 3, 4].map((n) => (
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
        GCRP-10 • PCC-1
      </div>
    </div>
  </div>
);

const DocControlFooterPart4: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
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
      GC TECHNICAL TRAINING • DOC: GC-JI-04 REV.02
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
      REF: GCRP-10 / ASME PCC-1-2019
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
/*  P4_S01: Hero 3D Opener (GC Logo Only)                                     */
/* -------------------------------------------------------------------------- */
const P4S01Intro: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const angle = interpolate(frame, [0, durFrames], [0.45, 1.35]);
  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  const b = beatsPart4.p4_s01_intro;
  const p1Active = frame >= beatFrame(b.part1_method);
  const p2Active = frame >= beatFrame(b.part2_seq);
  const activeBolt = Math.floor(frame / 28) % 8;
  const swing = Math.sin(frame / 14) * 0.14;

  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{ fov: 38 }}>
        <CameraRig position={[Math.cos(angle) * 7.2, 2.1, Math.sin(angle) * 7.2]} lookAt={[-0.95, 0.1, 0]} />
        <IndustrialStudio3D />
        <group position={[1.4, -0.1, 0]}>
          <TorqueFlangeHero3D activeBoltIdx={activeBolt} toolSwingRad={swing} />
        </group>
      </ThreeCanvas>

      {/* GC Logo Only (No GCME) */}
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
          background: 'linear-gradient(90deg, rgba(8,16,30,0.95) 0%, rgba(8,16,30,0.75) 74%, rgba(8,16,30,0) 100%)',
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
          ● JOINT INTEGRITY TRAINING • PART 4/4
        </div>
        <h1
          style={{
            color: COLORS.white,
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.22,
            marginTop: 20,
            paddingTop: 6,
            paddingBottom: 6,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 24}px)`,
          }}
        >
          Bolt Tightening
          <br />
          <span style={{ color: COLORS.orange }}>Sequence &amp; Inspection</span>
        </h1>

        <div style={{ display: 'flex', gap: 14, marginTop: 22, opacity: titleIn }}>
          <div style={{ background: p1Active ? 'rgba(249,115,22,0.22)' : 'rgba(255,255,255,0.08)', border: `1.5px solid ${p1Active ? COLORS.orange : 'rgba(255,255,255,0.2)'}`, borderRadius: 12, padding: '10px 18px', color: COLORS.white, fontSize: 17, fontWeight: 700 }}>
            1. Tightening Method &amp; Torque (GCRP-10)
          </div>
          <div style={{ background: p2Active ? 'rgba(16,185,129,0.24)' : 'rgba(255,255,255,0.08)', border: `1.5px solid ${p2Active ? COLORS.green : 'rgba(255,255,255,0.2)'}`, borderRadius: 12, padding: '10px 18px', color: COLORS.white, fontSize: 17, fontWeight: 700 }}>
            2. Star Pattern &amp; 4-Round Sequence (PCC-1)
          </div>
        </div>
      </div>

      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P4_S02: Quality Clamping Force                                            */
/* -------------------------------------------------------------------------- */
const P4S02ClampingForce: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart4.p4_s02_clamping_force;
  const angle = interpolate(frame, [0, durFrames], [0.45, 1.3]);
  const pulse = (Math.sin(frame / 16) + 1) * 0.5;

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart4 chapter={1} label="แรงกดประทับที่มีคุณภาพ (Quality Clamping Force & Preload Control)" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '550px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D CLAMPING FORCE VS. INTERNAL PRESSURE" badge="SEALING EQUILIBRIUM ✓" width={550} height={580}>
          <ThreeCanvas width={550} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 6.4, 1.6, Math.sin(angle) * 6.4]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <ClampingForceCutaway3D compressPulse={pulse} />
          </ThreeCanvas>
        </Viewport3D>
        <ClampingForceBoard
          noDamageFrame={beatFrame(b.no_damage)}
          torqueFrame={beatFrame(b.torque_method)}
          tensionFrame={beatFrame(b.tension_method)}
          elongFrame={beatFrame(b.elongation_method)}
        />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P4_S03: GCRP-10 4-Color Torque Selection Matrix                           */
/* -------------------------------------------------------------------------- */
const P4S03Gcrp10Table: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart4.p4_s03_gcrp10_table;
  const fW = beatFrame(b.white);
  const fY = beatFrame(b.yellow);
  const fG = beatFrame(b.green);
  const fB = beatFrame(b.blue);

  const tier: 'white' | 'yellow' | 'green' | 'blue' =
    frame >= fB ? 'blue' : frame >= fG ? 'green' : frame >= fY ? 'yellow' : 'white';
  const angle = interpolate(frame, [0, durFrames], [0.4, 1.5]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart4 chapter={1} label="เกณฑ์เลือกวิธีขันและเครื่องมือ 4 แถบสีตามมาตรฐาน GCRP-10" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '520px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title={`3D TOOLING SHOWCASE — ${tier.toUpperCase()} ZONE`} badge={`GCRP-10 ${tier.toUpperCase()}`} width={520} height={580}>
          <ThreeCanvas width={520} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 5.2, 2.2, Math.sin(angle) * 5.2]} lookAt={[0, 0.1, 0]} />
            <IndustrialStudio3D />
            <Gcrp10ToolsShowcase3D tier={tier} />
          </ThreeCanvas>
        </Viewport3D>
        <Gcrp10ColorTableBoard whiteFrame={fW} yellowFrame={fY} greenFrame={fG} blueFrame={fB} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P4_S04: ASME PCC-1 8-Bolt Star Pattern                                    */
/* -------------------------------------------------------------------------- */
const P4S04StarPattern: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const b = beatsPart4.p4_s04_star_pattern;
  const f12 = beatFrame(b.b12);
  const f34 = beatFrame(b.b34);
  const f58 = beatFrame(b.b58);
  const fCrush = beatFrame(b.even_crush);

  let starCount = 1;
  if (frame >= fCrush) starCount = 8;
  else if (frame >= f58) {
    const sub = Math.min(4, Math.floor((frame - f58) / 22) + 1);
    starCount = 4 + sub;
  } else if (frame >= f34) {
    starCount = frame >= f34 + 24 ? 4 : 3;
  } else if (frame >= f12) {
    starCount = frame >= f12 + 24 ? 2 : 1;
  }

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart4 chapter={2} label="ลำดับการขันไขว้ฝั่งตรงข้าม — ASME PCC-1 Star Pattern (8-Bolt)" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '550px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D NUMBERED BOLT SEQUENCE (1 → 8)" badge={`BOLT #${starCount} ACTIVE`} width={550} height={580}>
          <ThreeCanvas width={550} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[7.6, 0.75, 2.5]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <StarPatternFlange3D activeStarCount={starCount} />
          </ThreeCanvas>
        </Viewport3D>
        <StarPatternDiagramBoard activeStarCount={starCount} evenCrush={frame >= fCrush} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P4_S05: 4-Round Tightening & Bolt Relaxation Balancing                    */
/* -------------------------------------------------------------------------- */
const P4S05FourRounds: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const b = beatsPart4.p4_s05_four_rounds;
  const f1 = beatFrame(b.r1_30);
  const f2 = beatFrame(b.r2_60);
  const f3 = beatFrame(b.r3_100);
  const f4 = beatFrame(b.r4_rot);
  const fRel = beatFrame(b.relaxation);

  const inR4 = frame >= f4;
  const rotIdx = inR4 ? Math.min(7, Math.floor((frame - f4) / 20)) : -1;
  const starCount = inR4 ? 8 : (Math.floor(frame / 16) % 8) + 1;

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart4 chapter={2} label="การขัน 4 รอบ (30% → 60% → 100% → Final Rotational Pass) & แก้ Bolt Relaxation" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '530px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D
          title={inR4 ? 'ROUND 4: CLOCKWISE ROTATIONAL PASS (100%)' : 'ROUNDS 1–3: STAR PATTERN TIGHTENING'}
          badge={inR4 ? 'BALANCING LOAD ✓' : frame >= f3 ? '100% STAR' : frame >= f2 ? '60% STAR' : '30% STAR'}
          width={530}
          height={580}
        >
          <ThreeCanvas width={530} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[7.7, 0.75, 2.5]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <StarPatternFlange3D activeStarCount={starCount} rotationalIndex={rotIdx} />
          </ThreeCanvas>
        </Viewport3D>
        <FourRoundsChartBoard r1Frame={f1} r2Frame={f2} r3Frame={f3} r4Frame={f4} relaxFrame={fRel} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P4_S06: Pre-Torque Field Good Practice Steps                              */
/* -------------------------------------------------------------------------- */
const P4S06FieldSteps: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart4.p4_s06_field_steps;
  const angle = interpolate(frame, [0, durFrames], [0.35, 1.15]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart4 chapter={3} label="แนวปฏิบัติที่ดีหน้างานก่อนเริ่มขันทอร์ก (Pre-Torque Good Practice)" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '550px 1fr', gap: 28, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Viewport3D title="3D RIM NUMBERING & HAND TIGHTEN (≤ 20%)" badge="PRE-TORQUE READY" width={550} height={415}>
            <ThreeCanvas width={550} height={375} camera={{ fov: 38 }}>
              <CameraRig position={[Math.cos(angle) * 7.6, 1.1, Math.sin(angle) * 7.6]} lookAt={[0, 0, 0]} />
              <IndustrialStudio3D />
              <StarPatternFlange3D activeStarCount={8} />
            </ThreeCanvas>
          </Viewport3D>
          <div style={{ background: COLORS.white, borderRadius: 16, border: `2px solid ${COLORS.border}`, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 14, height: 176, overflow: 'hidden', fontFamily: FONT_SANS }}>
            <div style={{ width: 124, height: 164, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', flexShrink: 0 }}>
              <EngineerAvatar gesturing={true} scale={0.44} />
            </div>
            <div style={{ fontSize: 15.5, color: COLORS.navy, lineHeight: 1.5, paddingTop: 2, paddingBottom: 2 }}>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: COLORS.orange, fontFamily: FONT_MONO, marginBottom: 4 }}>FIELD MARKING RULE</div>
              <strong>ข้อแนะนำช่างประกอบ:</strong> เขียนเลขลำดับ <strong>1–8 บนขอบหน้าแปลน</strong> ก่อนขันตึงมือเสมอ เพื่อไม่ให้หลงลำดับขณะสลับรอบขัน
            </div>
          </div>
        </div>
        <FieldPreTorqueBoard
          s1Frame={beatFrame(b.s1_align)}
          s2Frame={beatFrame(b.s2_gasket)}
          s3Frame={beatFrame(b.s3_mark)}
          s4Frame={beatFrame(b.s4_hand)}
        />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P4_S07: 4-Point (<12") vs 8-Point (>=14") Flange Gap Check                */
/* -------------------------------------------------------------------------- */
const P4S07FlangeGapCheck: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart4.p4_s07_flange_gap_check;
  const f4 = beatFrame(b.four_pts);
  const f8 = beatFrame(b.eight_pts);
  const eight = frame >= f8;
  const angle = interpolate(frame, [0, durFrames], [0.45, 1.45]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart4 chapter={3} label="การตรวจวัดช่องว่างรอบหน้าแปลน — Flange Gap Check (4 มุม vs 8 มุม)" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '540px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D
          title="3D CIRCUMFERENTIAL FLANGE GAP MEASUREMENT"
          badge={eight ? '≥ 14" : 8-POINT CHECK' : '< 12" : 4-POINT CHECK'}
          width={540}
          height={580}
        >
          <ThreeCanvas width={540} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 6.5, 1.8, Math.sin(angle) * 6.5]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <FlangeGapMultiPoint3D eightPoints={eight} />
          </ThreeCanvas>
        </Viewport3D>
        <FlangeGapPointsBoard fourFrame={f4} eightFrame={f8} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P4_S08: 3 Essential Documents & 3-Tier Inspection Workflow                */
/* -------------------------------------------------------------------------- */
const P4S08DocsWorkflow: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart4.p4_s08_docs_workflow;
  const angle = interpolate(frame, [0, durFrames], [0.45, 1.35]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart4 chapter={4} label="เอกสารสำคัญ 3 ชนิด & กระบวนการส่งต่อตรวจรับ 3 ระดับ (Flange Assurance)" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '520px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D ASSEMBLED JOINT — QA/QC TO JOINT CHECKER" badge="ASSURANCE FLOW" width={520} height={580}>
          <ThreeCanvas width={520} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 6.8, 1.9, Math.sin(angle) * 6.8]} lookAt={[0, 0.1, 0]} />
            <IndustrialStudio3D />
            <TorqueFlangeHero3D activeBoltIdx={0} toolSwingRad={0} />
          </ThreeCanvas>
        </Viewport3D>
        <DocsAndWorkflowBoard
          doc1Frame={beatFrame(b.doc1)}
          doc2Frame={beatFrame(b.doc2)}
          doc3Frame={beatFrame(b.doc3)}
          tier1Frame={beatFrame(b.tier1)}
          tier2Frame={beatFrame(b.tier2)}
          tier3Frame={beatFrame(b.tier3)}
        />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P4_S09: Joint Checker Final Trick Points & Zero Leak Sign-Off             */
/* -------------------------------------------------------------------------- */
const P4S09JointCheckerFinal: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart4.p4_s09_joint_checker_final;
  const f1 = beatFrame(b.t1_table);
  const f2 = beatFrame(b.t2_hammer);
  const f3 = beatFrame(b.t3_mirror);
  const f4 = beatFrame(b.t4_thread);
  const fPass = beatFrame(b.passed);
  const passed = frame >= fPass;

  const angle = interpolate(frame, [0, durFrames], [0.45, 1.55]);
  const hammerTap = Math.abs(Math.sin(frame / 7));

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart4 chapter={4} label="Joint Checker Trick Points (Item 6) & ลงนามส่งมอบเดินระบบ Zero Leak" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '530px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D
          title="3D HAMMER TEST & FLASHLIGHT GASKET CHECK"
          badge={passed ? 'ZERO LEAK SIGNED OFF ✓' : frame >= f3 ? 'FLASHLIGHT CHECK' : frame >= f2 ? 'HAMMER TESTING' : 'FINAL CHECK'}
          width={530}
          height={590}
        >
          <ThreeCanvas width={530} height={550} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 6.3, 1.7, Math.sin(angle) * 6.3]} lookAt={[0, 0.1, 0]} />
            <IndustrialStudio3D />
            <JointCheckerFinalTest3D
              showHammer={frame >= f2 && frame < f3}
              showFlashlight={frame >= f3 && !passed}
              passed={passed}
              hammerTap={hammerTap}
            />
          </ThreeCanvas>
        </Viewport3D>
        <Part4JointCheckerFinalBoard t1Frame={f1} t2Frame={f2} t3Frame={f3} t4Frame={f4} passedFrame={fPass} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  MASTER PART 4/4 FULL COMPOSITION (9 Scenes, 4 Chapters)                   */
/* -------------------------------------------------------------------------- */
export const JointIntegrityPart4Full: React.FC = () => {
  let cursor = 0;
  const scenes = timingsPart4.map((s) => {
    const start = cursor;
    cursor += s.durationInFrames;
    return { ...s, start };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgLight }}>
      {/* Clean Industrial Training Mix: Soft Corporate BGM Bed tucked at ~-30dB */}
      <Audio src={staticFile('audio_fx/bgm_bed.mp3')} volume={0.42} loop />

      {scenes.map((s, idx) => (
        <Sequence key={s.id} from={s.start} durationInFrames={s.durationInFrames}>
          {/* Charon 0.95x Voiceover (-16 LUFS Hero) */}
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
          {s.id === 'p4_s03_gcrp10_table' && (
            <Sequence from={beatFrame(beatsPart4.p4_s03_gcrp10_table.blue)} durationInFrames={18}>
              <Audio src={staticFile('audio_fx/tick_clean.mp3')} volume={0.55} />
            </Sequence>
          )}
          {s.id === 'p4_s05_four_rounds' && (
            <Sequence from={beatFrame(beatsPart4.p4_s05_four_rounds.r4_rot)} durationInFrames={18}>
              <Audio src={staticFile('audio_fx/tick_clean.mp3')} volume={0.55} />
            </Sequence>
          )}
          {s.id === 'p4_s07_flange_gap_check' && (
            <Sequence from={beatFrame(beatsPart4.p4_s07_flange_gap_check.eight_pts)} durationInFrames={18}>
              <Audio src={staticFile('audio_fx/tick_clean.mp3')} volume={0.55} />
            </Sequence>
          )}
          {s.id === 'p4_s09_joint_checker_final' && (
            <Sequence from={beatFrame(beatsPart4.p4_s09_joint_checker_final.passed)} durationInFrames={25}>
              <Audio src={staticFile('audio_fx/passed_chime.mp3')} volume={0.65} />
            </Sequence>
          )}

          {s.id === 'p4_s01_intro' && <P4S01Intro subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p4_s02_clamping_force' && <P4S02ClampingForce subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p4_s03_gcrp10_table' && <P4S03Gcrp10Table subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p4_s04_star_pattern' && <P4S04StarPattern subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p4_s05_four_rounds' && <P4S05FourRounds subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p4_s06_field_steps' && <P4S06FieldSteps subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p4_s07_flange_gap_check' && <P4S07FlangeGapCheck subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p4_s08_docs_workflow' && <P4S08DocsWorkflow subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p4_s09_joint_checker_final' && <P4S09JointCheckerFinal subtitle={s.subtitle} durFrames={s.durationInFrames} />}

          <DocControlFooterPart4 dark={s.id === 'p4_s01_intro'} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
