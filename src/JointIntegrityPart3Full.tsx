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
import timingsPart3 from './timings_part3.json';
import beatsPart3 from './beats_part3.json';
import { COLORS, FONT_MONO, FONT_SANS } from './theme';
import { EngineerAvatar } from './components/EngineerAvatar';
import {
  AstmCodesBoard,
  BoltingDocumentsBoard,
  FrictionLossBoard,
  HookesLawChartBoard,
  NoMixingBoard,
  NutOrientationBoard,
  Part3JointCheckerBoard,
  StorageConditionBoard,
} from './components/Part3Boards';
import { IndustrialStudio3D } from './components3d/FlangeHardware';
import {
  BoltConditionCompare3D,
  BoltedFlangeInspection3D,
  BoltEngagementMacro3D,
  BoltStretchHooke3D,
  FrictionLossBolt3D,
  NutOrientationCompare3D,
  StudBoltWithNut3D,
} from './components3d/Part3Hardware';

// Convert spoken audio timestamp (seconds) into exact scene frame (audio starts at frame 6)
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

const EpisodeHeaderPart3: React.FC<{ chapter: number; label: string }> = ({ chapter, label }) => (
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
          JOINT INTEGRITY PART 3/4 • CHAPTER {chapter} OF 4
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
        ASME PCC-1
      </div>
    </div>
  </div>
);

const DocControlFooterPart3: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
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
      GC TECHNICAL TRAINING • DOC: GC-JI-03 REV.02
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
      REF: ASTM A193 / ASTM A194 / ASME PCC-1-2019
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
/*  P3_S01: Hero 3D Opener — Stud Bolt & Heavy Hex Nut Stamping               */
/* -------------------------------------------------------------------------- */
const P3S01Intro: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const angle = interpolate(frame, [0, durFrames], [0.25, 0.85]);
  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  const stampActive = frame >= beatFrame(beatsPart3.p3_s01_intro.stamping);

  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{ fov: 38 }}>
        <CameraRig position={[Math.cos(angle) * 6.8, 1.4, Math.sin(angle) * 6.8]} lookAt={[-0.7, 0, 0]} />
        <IndustrialStudio3D />
        <group position={[1.05, 0.05, 0]} rotation={[0.08, -0.35, 0]}>
          <StudBoltWithNut3D boltCode="B7" nutCode="2H" highlightStamp={stampActive} />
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
          background: 'linear-gradient(90deg, rgba(8,16,30,0.95) 0%, rgba(8,16,30,0.74) 74%, rgba(8,16,30,0) 100%)',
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
          ● JOINT INTEGRITY TRAINING • PART 3/4
        </div>
        <h1
          style={{
            color: COLORS.white,
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.24,
            marginTop: 22,
            paddingTop: 6,
            paddingBottom: 6,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 24}px)`,
          }}
        >
          Bolting &amp; Nut
          <br />
          <span style={{ color: COLORS.orange }}>Good Practice</span>
        </h1>
        <div style={{ marginTop: 18, fontSize: 23, color: '#CBD5E1', opacity: titleIn, lineHeight: 1.5, paddingTop: 4, paddingBottom: 4 }}>
          การจำแนกรหัสเกรด ASTM • กฎของฮุก 75% Yield • Anti-Seize &amp; การตรวจตาม ASME PCC-1
        </div>
      </div>

      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P3_S02: ASTM A193 & A194 Codes & Mechanical Strength                      */
/* -------------------------------------------------------------------------- */
const P3S02AstmCodes: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart3.p3_s02_astm_codes;
  const fB7 = beatFrame(b.b7);
  const fB7m = beatFrame(b.b7m);
  const fB8 = beatFrame(b.b8);
  const fStr = beatFrame(b.strength);
  const fHi = beatFrame(b.hightemp);

  const code = frame >= fHi ? 'B16' : frame >= fB8 ? 'B8M' : frame >= fB7m ? 'B7M' : 'B7';
  const steel = frame >= fB8 && frame < fHi ? '#E2E8F0' : '#8FA3B8';
  const angle = interpolate(frame, [0, durFrames], [0.28, 0.88]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart3 chapter={1} label="รหัสวัสดุ ASTM A193 (Stud Bolt) & ASTM A194 (Heavy Hex Nut)" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '560px 1fr', gap: 28, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Viewport3D title={`3D FASTENER GRADE STAMPING — ASTM ${code}`} badge={`GRADE ${code}`} width={560} height={415}>
            <ThreeCanvas width={560} height={375} camera={{ fov: 38 }}>
              <CameraRig position={[Math.cos(angle) * 5.8, 1.25, Math.sin(angle) * 5.8]} lookAt={[0.35, 0, 0]} />
              <IndustrialStudio3D />
              <StudBoltWithNut3D boltCode={code} steelColor={steel} highlightStamp={true} />
            </ThreeCanvas>
          </Viewport3D>
          <div style={{ background: COLORS.white, borderRadius: 16, border: `2px solid ${COLORS.border}`, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 14, height: 176, overflow: 'hidden', fontFamily: FONT_SANS }}>
            <div style={{ width: 124, height: 164, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', flexShrink: 0 }}>
              <EngineerAvatar gesturing={true} scale={0.44} />
            </div>
            <div style={{ fontSize: 15.5, color: COLORS.navy, lineHeight: 1.5, paddingTop: 2, paddingBottom: 2 }}>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: COLORS.orange, fontFamily: FONT_MONO, marginBottom: 4 }}>ASTM STAMPING CHECK</div>
              <strong>จุดสังเกตหน้างาน:</strong> ตรวจรหัสที่ <strong>ปลาย Stud Bolt</strong> คู่กับ <strong>หัว Hex Nut</strong> ให้ตรงกับ Plant Piping Spec เสมอ
            </div>
          </div>
        </div>
        <AstmCodesBoard b7Frame={fB7} b7mFrame={fB7m} b8Frame={fB8} strengthFrame={fStr} highTempFrame={fHi} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P3_S03: Hex Nut Orientation, Plain Area & Heavy Hex Nut                   */
/* -------------------------------------------------------------------------- */
const P3S03NutOrientation: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart3.p3_s03_nut_orientation;
  const fMark = beatFrame(b.markup_out);
  const fFlat = beatFrame(b.flat_in);
  const fHeavy = beatFrame(b.heavy_nut);
  const fNoLight = beatFrame(b.no_light);
  const angle = interpolate(frame, [0, durFrames], [0.55, 1.25]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart3 chapter={1} label="ทิศทางการประกอบ Hex Nut, Bearing Surface & Heavy Hex Nut" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '560px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D HEX NUT ORIENTATION & HEAVY NUT CHECK" badge={frame >= fFlat ? 'BEARING IN ✓' : 'STAMPING OUT'} width={560} height={600}>
          <ThreeCanvas width={560} height={560} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 5.3, 1.2, Math.sin(angle) * 5.3]} lookAt={[0.1, -0.25, 0]} />
            <IndustrialStudio3D />
            <NutOrientationCompare3D showMarkupOut={frame >= fMark} showBearingIn={frame >= fFlat} showHeavyCompare={frame >= fHeavy} />
          </ThreeCanvas>
        </Viewport3D>
        <NutOrientationBoard markupFrame={fMark} flatFrame={fFlat} heavyFrame={fHeavy} noLightFrame={fNoLight} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P3_S04: Hooke's Law & <= 75% Yield Torque Rule                            */
/* -------------------------------------------------------------------------- */
const P3S04HookesLaw: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const b = beatsPart3.p3_s04_hookes_law;
  const fEl = beatFrame(b.elastic);
  const fPl = beatFrame(b.plastic);
  const fFr = beatFrame(b.fracture);
  const fY75 = beatFrame(b.yield75);

  const phase: 'elastic' | 'plastic' | 'fracture' =
    frame >= fY75 ? 'elastic' : frame >= fFr ? 'fracture' : frame >= fPl ? 'plastic' : 'elastic';
  const stretch = interpolate(frame, [fEl, fFr], [0.1, 1.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart3 chapter={2} label="พฤติกรรม Stud Bolt เมื่อขันอัดตามกฎของฮุก (Hooke's Law & ≤ 75% Yield)" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '540px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D TENSILE DEFORMATION SIMULATION" badge={phase.toUpperCase()} width={540} height={560}>
          <ThreeCanvas width={540} height={520} camera={{ fov: 38 }}>
            <CameraRig position={[0, 1.4, 6.2]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <BoltStretchHooke3D phase={phase} stretchProgress={frame >= fY75 ? 0.35 : stretch} />
          </ThreeCanvas>
        </Viewport3D>
        <HookesLawChartBoard elasticFrame={fEl} plasticFrame={fPl} fractureFrame={fFr} yield75Frame={fY75} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P3_S05: Friction Loss (50% / 40% / 10%) & Anti-Seize Lubrication          */
/* -------------------------------------------------------------------------- */
const P3S05FrictionLube: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart3.p3_s05_friction_lube;
  const fPre = beatFrame(b.preload10);
  const fNut = beatFrame(b.nut50);
  const fThr = beatFrame(b.thread40);
  const fLube = beatFrame(b.antiseize);
  const fBan = beatFrame(b.ban_service);
  const angle = interpolate(frame, [0, durFrames], [0.55, 1.25]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart3 chapter={2} label="การสูญเสียแรงจากความฝืด (Frictional Losses) & สารหล่อลื่น Anti-Seize" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '550px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D FRICTION LOSS ZONES & ANTI-SEIZE COAT" badge={frame >= fLube ? 'ANTI-SEIZE APPLIED' : '90% FRICTION LOSS'} width={550} height={580}>
          <ThreeCanvas width={550} height={540} camera={{ fov: 37 }}>
            <CameraRig position={[Math.cos(angle) * 5.2, 1.3, Math.sin(angle) * 5.2]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <FrictionLossBolt3D highlightNutFace={frame >= fNut} highlightThreads={frame >= fThr} lubricated={frame >= fLube} />
          </ThreeCanvas>
        </Viewport3D>
        <FrictionLossBoard preloadFrame={fPre} nutFrame={fNut} threadFrame={fThr} lubeFrame={fLube} banFrame={fBan} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P3_S06: Storage & Condition Inspection                                    */
/* -------------------------------------------------------------------------- */
const P3S06StorageCondition: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart3.p3_s06_storage_condition;
  const fDef = beatFrame(b.defects);
  const fJob = beatFrame(b.job_owner);
  const angle = interpolate(frame, [0, durFrames], [0.95, 1.55]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart3 chapter={3} label="การจัดเก็บและการคัดแยกสภาพความพร้อมของ Stud Bolt & Nut" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '550px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D CONDITION CHECK: GOOD VS CORRODED/BENT" badge={frame >= fDef ? 'REJECT DEFECTIVE ✕' : 'INSPECTING'} width={550} height={580}>
          <ThreeCanvas width={550} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 5.5, 0.8, Math.sin(angle) * 5.5]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <BoltConditionCompare3D showDefects={frame >= fDef} />
          </ThreeCanvas>
        </Viewport3D>
        <StorageConditionBoard defectsFrame={fDef} jobOwnerFrame={fJob} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P3_S07: Bolt Engagement Macro Dashboard (>= 1 Full Thread)                */
/* -------------------------------------------------------------------------- */
const P3S07BoltEngagement: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const b = beatsPart3.p3_s07_bolt_engagement;
  const fOne = beatFrame(b.one_thread);
  const fThree = beatFrame(b.three_threads);
  const fRec = beatFrame(b.recessed);
  const isRecessed = frame >= fRec;

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart3 chapter={3} label="ระยะยื่นเกลียวหลังขันแน่น — Bolt Engagement (≥ 1 Full Thread)" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '520px 1fr', gap: 28, alignItems: 'stretch' }}>
        {/* Left Criteria Summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: FONT_SANS }}>
          <div style={{ background: COLORS.white, borderRadius: 18, border: `3px solid ${frame >= fOne ? COLORS.green : COLORS.blue}`, padding: '20px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy }}>เกณฑ์ Bolt Engagement</span>
              <span style={{ background: COLORS.green, color: COLORS.white, padding: '5px 12px', borderRadius: 8, fontFamily: FONT_MONO, fontWeight: 800 }}>
                ≥ 1 THREAD ✓
              </span>
            </div>
            <p style={{ fontSize: 16.5, color: COLORS.slate, marginTop: 10, lineHeight: 1.52, paddingTop: 3, paddingBottom: 3 }}>
              ขัดเกลียวด้วยแปรงลวดก่อนประกอบ และหลังขันแน่นต้องเหลือเกลียวสตัดโผล่พ้นขอบนอกนัท <strong>อย่างน้อย 1 เกลียวเต็ม</strong>
            </p>
          </div>

          <div style={{ background: frame >= fThree ? COLORS.orangeSoft : COLORS.white, borderRadius: 18, border: `2px solid ${COLORS.orange}`, padding: '18px 24px' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: '#C2410C' }}>MAX STRESS PROFILE</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.navy, marginTop: 4, lineHeight: 1.48, paddingTop: 2, paddingBottom: 2 }}>
              แรงเค้นสูงสุดรับอยู่ที่ <strong>3 เกลียวแรก</strong> ด้านในหัวนัท
            </div>
          </div>

          <div style={{ background: isRecessed ? COLORS.redSoft : COLORS.white, borderRadius: 18, border: `2.5px solid ${isRecessed ? COLORS.red : COLORS.border}`, padding: '18px 24px', flex: 1 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: '#DC2626' }}>PROHIBITED • RECESSED BOLT</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#991B1B', marginTop: 4, lineHeight: 1.48, paddingTop: 2, paddingBottom: 2 }}>
              ✕ ห้ามปลายสตัดยุบจมเข้าไปในตัวนัท
            </div>
            <p style={{ fontSize: 15.5, color: COLORS.navy, marginTop: 6, lineHeight: 1.5 }}>
              น้ำและความชื้นจะเข้าไปขังในซอกเกลียวด้านใน ก่อให้เกิดสนิมและการกัดกร่อน (Corrosion) จนถอดไม่ออก
            </p>
          </div>
        </div>

        {/* Right Wide 3D Macro Viewport */}
        <Viewport3D
          title="3D MACRO THREAD PROTRUSION & STRESS PROFILE"
          badge={isRecessed ? 'RECESSED WATER TRAP ✕' : '≥ 1 FULL THREAD PROTRUDING ✓'}
          width={1276}
          height={640}
        >
          <ThreeCanvas width={1276} height={600} camera={{ fov: 34 }}>
            <CameraRig position={[0.2, 0.9, 5.1]} lookAt={[0.05, 0, 0]} />
            <IndustrialStudio3D />
            <BoltEngagementMacro3D showStressZone={frame >= fThree} recessedBad={isRecessed} />
          </ThreeCanvas>
        </Viewport3D>
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P3_S08: Danger of Mixing Material Grades                                  */
/* -------------------------------------------------------------------------- */
const P3S08NoMixing: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart3.p3_s08_no_mixing;
  const fR1 = beatFrame(b.risk1_thermal);
  const fR2 = beatFrame(b.risk2_galvanic);
  const angle = interpolate(frame, [0, durFrames], [0.45, 1.35]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart3 chapter={3} label="ข้อห้ามสำคัญ: ห้ามผสมเกรดและชนิดวัสดุ (No Mixing Grade / Material)" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '550px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D MIXED FASTENER HAZARD — THERMAL & GALVANIC" badge="MIXING PROHIBITED ⛔" width={550} height={580}>
          <ThreeCanvas width={550} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 6.4, 1.8, Math.sin(angle) * 6.4]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <BoltedFlangeInspection3D mode="mixed_danger" />
          </ThreeCanvas>
        </Viewport3D>
        <NoMixingBoard risk1Frame={fR1} risk2Frame={fR2} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P3_S09: 3 Required Bolting & Tightening Documents                         */
/* -------------------------------------------------------------------------- */
const P3S09Documents: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart3.p3_s09_documents;
  const angle = interpolate(frame, [0, durFrames], [0.5, 1.4]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart3 chapter={4} label="เอกสารสำคัญ 3 ชนิดสำหรับงานประกอบโบลต์และขันแน่น (Bolt Tightening)" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '550px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D COMPLETE FLANGE JOINT — SPEC VERIFICATION" badge="3 CORE DOCUMENTS" width={550} height={580}>
          <ThreeCanvas width={550} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 6.4, 1.7, Math.sin(angle) * 6.4]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <BoltedFlangeInspection3D mode="documents" />
          </ThreeCanvas>
        </Viewport3D>
        <BoltingDocumentsBoard doc1Frame={beatFrame(b.doc1)} doc2Frame={beatFrame(b.doc2)} doc3Frame={beatFrame(b.doc3)} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P3_S10: Joint Checker 6-Point Inspection & Final PASSED                   */
/* -------------------------------------------------------------------------- */
const P3S10JointChecker: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart3.p3_s10_joint_checker;
  const steps: [number, number, number, number, number, number] = [
    beatFrame(b.c1),
    beatFrame(b.c2),
    beatFrame(b.c3),
    beatFrame(b.c4),
    beatFrame(b.c5),
    beatFrame(b.c6),
  ];
  const fPassed = beatFrame(b.passed);
  const passed = frame >= fPassed;
  const activeStep = steps.filter((f) => frame >= f).length;
  const angle = interpolate(frame, [0, durFrames], [0.4, 1.65]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart3 chapter={4} label="ASME PCC-1 Joint Checker — ตรวจยืนยัน Item 3 & Item 4 ครบ 6 จุด" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '540px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D
          title="3D JOINT CHECKER FINAL VERIFICATION"
          badge={passed ? 'ALL 6 CHECKS PASSED ✓' : `CHECKING ${Math.max(1, activeStep)}/6`}
          width={540}
          height={590}
        >
          <ThreeCanvas width={540} height={550} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 6.3, 1.7, Math.sin(angle) * 6.3]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <BoltedFlangeInspection3D mode="inspection" activeStep={activeStep} passed={passed} />
          </ThreeCanvas>
        </Viewport3D>
        <Part3JointCheckerBoard stepFrames={steps} passedFrame={fPassed} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  MASTER PART 3/4 FULL COMPOSITION (10 Scenes, 4 Chapters)                  */
/* -------------------------------------------------------------------------- */
export const JointIntegrityPart3Full: React.FC = () => {
  let cursor = 0;
  const scenes = timingsPart3.map((s) => {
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
          {s.id === 'p3_s03_nut_orientation' && (
            <Sequence from={beatFrame(beatsPart3.p3_s03_nut_orientation.no_light)} durationInFrames={20}>
              <Audio src={staticFile('audio_fx/warn_chime.mp3')} volume={0.45} />
            </Sequence>
          )}
          {s.id === 'p3_s04_hookes_law' && (
            <Sequence from={beatFrame(beatsPart3.p3_s04_hookes_law.yield75)} durationInFrames={18}>
              <Audio src={staticFile('audio_fx/tick_clean.mp3')} volume={0.55} />
            </Sequence>
          )}
          {s.id === 'p3_s05_friction_lube' && (
            <Sequence from={beatFrame(beatsPart3.p3_s05_friction_lube.ban_service)} durationInFrames={20}>
              <Audio src={staticFile('audio_fx/warn_chime.mp3')} volume={0.48} />
            </Sequence>
          )}
          {s.id === 'p3_s06_storage_condition' && (
            <Sequence from={beatFrame(beatsPart3.p3_s06_storage_condition.job_owner)} durationInFrames={20}>
              <Audio src={staticFile('audio_fx/warn_chime.mp3')} volume={0.45} />
            </Sequence>
          )}
          {s.id === 'p3_s08_no_mixing' && (
            <Sequence from={beatFrame(beatsPart3.p3_s08_no_mixing.risk2_galvanic)} durationInFrames={20}>
              <Audio src={staticFile('audio_fx/warn_chime.mp3')} volume={0.45} />
            </Sequence>
          )}
          {s.id === 'p3_s10_joint_checker' && (
            <Sequence from={beatFrame(beatsPart3.p3_s10_joint_checker.passed)} durationInFrames={25}>
              <Audio src={staticFile('audio_fx/passed_chime.mp3')} volume={0.65} />
            </Sequence>
          )}

          {s.id === 'p3_s01_intro' && <P3S01Intro subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p3_s02_astm_codes' && <P3S02AstmCodes subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p3_s03_nut_orientation' && <P3S03NutOrientation subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p3_s04_hookes_law' && <P3S04HookesLaw subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p3_s05_friction_lube' && <P3S05FrictionLube subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p3_s06_storage_condition' && <P3S06StorageCondition subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p3_s07_bolt_engagement' && <P3S07BoltEngagement subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p3_s08_no_mixing' && <P3S08NoMixing subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p3_s09_documents' && <P3S09Documents subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p3_s10_joint_checker' && <P3S10JointChecker subtitle={s.subtitle} durFrames={s.durationInFrames} />}

          <DocControlFooterPart3 dark={s.id === 'p3_s01_intro'} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
