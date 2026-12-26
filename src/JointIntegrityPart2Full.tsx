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
import timingsPart2 from './timings_part2.json';
import beatsPart2 from './beats_part2.json';
import { COLORS, FONT_MONO, FONT_SANS } from './theme';
import { EngineerAvatar } from './components/EngineerAvatar';
import {
  GasketColorCodeBoard,
  GasketDocumentsBoard,
  GasketPreAssemblyBoard,
  GasketTypesMatrixBoard,
  KamprofileBoard,
  Part2JointCheckerBoard,
  SpwAnatomyBoard,
  SpwStampingBoard,
} from './components/Part2Boards';
import { IndustrialStudio3D } from './components3d/FlangeHardware';
import {
  GasketConditionCompare3D,
  GasketStaticSealHero3D,
  JointCheckerGasketInspect3D,
  KamprofileCutaway3D,
  SpwExplodedAnatomy3D,
  SpwStampedAndColor3D,
  ThreeGasketTypes3D,
} from './components3d/Part2Hardware';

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

const EpisodeHeaderPart2: React.FC<{ chapter: number; label: string }> = ({ chapter, label }) => (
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
          JOINT INTEGRITY PART 2/4 • CHAPTER {chapter} OF 4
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
        ASME B16.20 • PCC-1
      </div>
    </div>
  </div>
);

const DocControlFooterPart2: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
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
      GC TECHNICAL TRAINING • DOC: GC-JI-02 REV.02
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
      REF: ASME B16.20 / ASME B16.21 / ASME PCC-1-2019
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
/*  P2_S01: Hero 3D Opener — Gasket Static Seal (GC Logo Only)                */
/* -------------------------------------------------------------------------- */
const P2S01Intro: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const angle = interpolate(frame, [0, durFrames], [0.45, 1.35]);
  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  const fSeal = beatFrame(beatsPart2.p2_s01_intro.static_seal);
  const sealActive = frame >= fSeal;
  const gapOffset = interpolate(frame, [0, fSeal], [0.38, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{ fov: 38 }}>
        <CameraRig position={[Math.cos(angle) * 7.1, 2.0, Math.sin(angle) * 7.1]} lookAt={[-0.95, 0, 0]} />
        <IndustrialStudio3D />
        <group position={[1.4, -0.05, 0]}>
          <GasketStaticSealHero3D sealActive={sealActive} gapOffset={gapOffset} />
        </group>
      </ThreeCanvas>

      {/* GC Logo Only */}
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
          ● JOINT INTEGRITY TRAINING • PART 2/4
        </div>
        <h1
          style={{
            color: COLORS.white,
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.22,
            marginTop: 20,
            paddingTop: 6,
            paddingBottom: 6,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 24}px)`,
          }}
        >
          Gasket Selection
          <br />
          <span style={{ color: COLORS.orange }}>Color Code &amp; Check</span>
        </h1>
        <div style={{ marginTop: 18, fontSize: 23, color: '#CBD5E1', opacity: titleIn, lineHeight: 1.5, paddingTop: 4, paddingBottom: 4 }}>
          Static Seal • Spiral Wound &amp; Kamprofile • รหัสสี ASME B16.20 / GCWI &amp; การส่องตรวจ
        </div>
      </div>

      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P2_S02: 3 ASME Gasket Categories                                          */
/* -------------------------------------------------------------------------- */
const P2S02GasketTypes: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart2.p2_s02_gasket_types;
  const f1 = beatFrame(b.non_metal);
  const f2 = beatFrame(b.semi_metal);
  const f3 = beatFrame(b.metallic);

  const activeType: 1 | 2 | 3 = frame >= f3 ? 3 : frame >= f2 ? 2 : 1;
  const badgeLabel = activeType === 3 ? 'METALLIC RTJ' : activeType === 2 ? 'SEMI-METALLIC SPW' : 'NON-METALLIC SHEET';
  const angle = interpolate(frame, [0, durFrames], [0.35, 0.85]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart2 chapter={1} label="3 ประเภทหลักของปะเก็นตามมาตรฐาน ASME B16.21 & ASME B16.20" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '540px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D GASKET CATEGORY SHOWCASE" badge={badgeLabel} width={540} height={580}>
          <ThreeCanvas width={540} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 5.3, 1.1, Math.sin(angle) * 5.3]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <ThreeGasketTypes3D activeType={activeType} />
          </ThreeCanvas>
        </Viewport3D>
        <GasketTypesMatrixBoard f1={f1} f2={f2} f3={f3} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P2_S03: Spiral Wound Gasket 3-Part Exploded Anatomy                       */
/* -------------------------------------------------------------------------- */
const P2S03SpwAnatomy: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart2.p2_s03_spw_anatomy;
  const fIn = beatFrame(b.inner_ring);
  const fWi = beatFrame(b.winding);
  const fOu = beatFrame(b.outer_ring);

  const activePart: 'inner' | 'winding' | 'outer' = frame >= fOu ? 'outer' : frame >= fWi ? 'winding' : 'inner';
  const spread = interpolate(frame, [0, 35], [0, 1.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const angle = interpolate(frame, [0, durFrames], [0.68, 1.08]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart2 chapter={2} label="Spiral Wound Gasket (SPW) — 3 องค์ประกอบและหน้าที่หลัก" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '550px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D EXPLODED SPIRAL WOUND GASKET" badge={`${activePart.toUpperCase()} RING`} width={550} height={580}>
          <ThreeCanvas width={550} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 6.6, 1.3, Math.sin(angle) * 6.6]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <SpwExplodedAnatomy3D activePart={activePart} spread={spread} />
          </ThreeCanvas>
        </Viewport3D>
        <SpwAnatomyBoard fInner={fIn} fWinding={fWi} fOuter={fOu} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P2_S04: SPW Stamped Marking (ASME B16.20)                                 */
/* -------------------------------------------------------------------------- */
const P2S04SpwMarking: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart2.p2_s04_spw_marking;
  const fId = beatFrame(b.id_stamp);
  const fOd = beatFrame(b.od_stamp);
  const angle = interpolate(frame, [0, durFrames], [0.04, 0.28]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart2 chapter={2} label="วิธีอ่านรหัสตอก Stamping บนปะเก็น Spiral Wound (ASME B16.20)" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '540px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D MACRO STAMPED MARKING (ID & OD)" badge={frame >= fOd ? 'OUTER RING CODE' : 'INNER RING ID'} width={540} height={580}>
          <ThreeCanvas width={540} height={540} camera={{ fov: 36 }}>
            <CameraRig position={[5.3, 0.42, Math.sin(angle) * 1.6]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <SpwStampedAndColor3D mode="stamping" highlightId={frame >= fId && frame < fOd} highlightOd={frame >= fOd} />
          </ThreeCanvas>
        </Viewport3D>
        <SpwStampingBoard idFrame={fId} odFrame={fOd} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P2_S05: ASME B16.20 & GCWI OD Color Coding                                */
/* -------------------------------------------------------------------------- */
const P2S05ColorCodes: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart2.p2_s05_color_codes;
  const fWi = beatFrame(b.winding_col);
  const fFi = beatFrame(b.filler_col);
  const fRa = beatFrame(b.rating_col);
  const angle = interpolate(frame, [0, durFrames], [0.25, 0.72]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart2 chapter={2} label="รหัสสีขอบปะเก็น ASME B16.20 (Winding / Filler) & สีพ่น 4 มุมโรงงาน GC" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '520px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D
          title="3D OD COLOR CODE (316L + PTFE)"
          badge={frame >= fRa ? 'GCWI 150# BLUE' : 'ASME B16.20 RIM'}
          width={520}
          height={580}
        >
          <ThreeCanvas width={520} height={540} camera={{ fov: 37 }}>
            <CameraRig position={[Math.cos(angle) * 5.4, 1.35, Math.sin(angle) * 5.4]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <SpwStampedAndColor3D mode="color_code" showRatingSpots={frame >= fRa} />
          </ThreeCanvas>
        </Viewport3D>
        <GasketColorCodeBoard windingFrame={fWi} fillerFrame={fFi} ratingFrame={fRa} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P2_S06: Kamprofile Gasket                                                 */
/* -------------------------------------------------------------------------- */
const P2S06Kamprofile: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart2.p2_s06_kamprofile;
  const fSer = beatFrame(b.serrated);
  const fBen = beatFrame(b.benefits);
  const fRec = beatFrame(b.recond);
  const explode = interpolate(frame, [fSer, fSer + 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const angle = interpolate(frame, [0, durFrames], [0.55, 0.92]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart2 chapter={2} label="Kamprofile Gasket — โครงสร้างแกนโลหะร่องฟันปลา (Serrated Core) & จุดเด่น" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '540px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D title="3D KAMPROFILE SERRATED CORE & FACING" badge="SERRATED CORE" width={540} height={580}>
          <ThreeCanvas width={540} height={540} camera={{ fov: 37 }}>
            <CameraRig position={[Math.cos(angle) * 5.4, 1.25, Math.sin(angle) * 5.4]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <KamprofileCutaway3D explodeLayer={explode} />
          </ThreeCanvas>
        </Viewport3D>
        <KamprofileBoard serratedFrame={fSer} benefitsFrame={fBen} recondFrame={fRec} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P2_S07: Pre-Assembly Good Condition & No Double Gasket                    */
/* -------------------------------------------------------------------------- */
const P2S07GoodCondition: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart2.p2_s07_good_condition;
  const fCnt = beatFrame(b.count_all);
  const fJob = beatFrame(b.job_owner);
  const fNoD = beatFrame(b.no_double);
  const angle = interpolate(frame, [0, durFrames], [0.35, 0.82]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart2 chapter={3} label="แนวปฏิบัติหน้างานก่อนใส่ Final Gasket & ข้อห้าม Double Gasket" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '540px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D
          title="3D SINGLE NEW GASKET VS. DOUBLE GASKET HAZARD"
          badge={frame >= fNoD ? 'NO DOUBLE GASKET ⛔' : 'PRE-INSTALL CHECK'}
          width={540}
          height={580}
        >
          <ThreeCanvas width={540} height={540} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 5.6, 0.9, Math.sin(angle) * 5.6]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <GasketConditionCompare3D showDoubleDanger={frame >= fNoD} />
          </ThreeCanvas>
        </Viewport3D>
        <GasketPreAssemblyBoard countFrame={fCnt} jobOwnerFrame={fJob} noDoubleFrame={fNoD} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P2_S08: 4 Mandatory Gasket Documents                                      */
/* -------------------------------------------------------------------------- */
const P2S08Documents: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart2.p2_s08_documents;
  const angle = interpolate(frame, [0, durFrames], [0.45, 1.35]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart2 chapter={4} label="เอกสารบังคับ 4 ชนิดสำหรับตรวจสอบความถูกต้องของ Final Gasket" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '540px 1fr', gap: 28, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Viewport3D title="3D FLANGE JOINT — 4-DOCUMENT CROSS CHECK" badge="SPEC VERIFIED" width={540} height={415}>
            <ThreeCanvas width={540} height={375} camera={{ fov: 38 }}>
              <CameraRig position={[Math.cos(angle) * 6.4, 1.7, Math.sin(angle) * 6.4]} lookAt={[0, 0, 0]} />
              <IndustrialStudio3D />
              <JointCheckerGasketInspect3D showBeam={false} passed={false} />
            </ThreeCanvas>
          </Viewport3D>
          <div style={{ background: COLORS.white, borderRadius: 16, border: `2px solid ${COLORS.border}`, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 14, height: 176, overflow: 'hidden', fontFamily: FONT_SANS }}>
            <div style={{ width: 124, height: 164, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', flexShrink: 0 }}>
              <EngineerAvatar gesturing={true} scale={0.44} />
            </div>
            <div style={{ fontSize: 15.5, color: COLORS.navy, lineHeight: 1.5, paddingTop: 2, paddingBottom: 2 }}>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: COLORS.orange, fontFamily: FONT_MONO, marginBottom: 4 }}>SPEC MISMATCH RULE</div>
              <strong>ย้ำเตือนหน้างาน:</strong> หากข้อมูลปะเก็นใน <strong>ISO Drawing</strong> ไม่ตรงกับ <strong>Piping Spec</strong> ให้แจ้ง Job Owner ยืนยันก่อนประกอบทันที
            </div>
          </div>
        </div>
        <GasketDocumentsBoard d1={beatFrame(b.doc1)} d2={beatFrame(b.doc2)} d3={beatFrame(b.doc3)} d4={beatFrame(b.doc4)} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  P2_S09: Joint Checker Item 2 Inspection (Flashlight & Mirror)             */
/* -------------------------------------------------------------------------- */
const P2S09JointChecker: React.FC<{ subtitle: string; durFrames: number }> = ({ subtitle, durFrames }) => {
  const frame = useCurrentFrame();
  const b = beatsPart2.p2_s09_joint_checker;
  const fFl = beatFrame(b.flashlight);
  const fNd = beatFrame(b.no_double);
  const fOd = beatFrame(b.od_clearance);
  const fPa = beatFrame(b.passed);
  const passed = frame >= fPa;
  const angle = interpolate(frame, [0, durFrames], [0.82, 1.28]);

  return (
    <AbsoluteFill>
      <LightBlueprintBg />
      <EpisodeHeaderPart2 chapter={4} label="ASME PCC-1 Joint Checker — เทคนิคส่องตรวจปะเก็นใน Item 2" />
      <div style={{ position: 'absolute', top: 104, left: 48, right: 48, bottom: 104, display: 'grid', gridTemplateColumns: '530px 1fr', gap: 28, alignItems: 'center' }}>
        <Viewport3D
          title="3D FLASHLIGHT & MIRROR GASKET CHECK"
          badge={passed ? 'ITEM 2 PASSED ✓' : 'FLASHLIGHT + MIRROR'}
          width={530}
          height={590}
        >
          <ThreeCanvas width={530} height={550} camera={{ fov: 38 }}>
            <CameraRig position={[Math.cos(angle) * 6.5, 1.5, Math.sin(angle) * 6.5]} lookAt={[0, 0, 0]} />
            <IndustrialStudio3D />
            <JointCheckerGasketInspect3D showBeam={frame >= fFl} passed={passed} />
          </ThreeCanvas>
        </Viewport3D>
        <Part2JointCheckerBoard flashFrame={fFl} noDoubleFrame={fNd} odFrame={fOd} passedFrame={fPa} />
      </div>
      <EpisodeSubtitle text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  MASTER PART 2/4 FULL COMPOSITION (9 Scenes, 4 Chapters)                   */
/* -------------------------------------------------------------------------- */
export const JointIntegrityPart2Full: React.FC = () => {
  let cursor = 0;
  const scenes = timingsPart2.map((s) => {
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
          {s.id === 'p2_s05_color_codes' && (
            <Sequence from={beatFrame(beatsPart2.p2_s05_color_codes.rating_col)} durationInFrames={18}>
              <Audio src={staticFile('audio_fx/tick_clean.mp3')} volume={0.55} />
            </Sequence>
          )}
          {s.id === 'p2_s07_good_condition' && (
            <Sequence from={beatFrame(beatsPart2.p2_s07_good_condition.no_double)} durationInFrames={20}>
              <Audio src={staticFile('audio_fx/warn_chime.mp3')} volume={0.48} />
            </Sequence>
          )}
          {s.id === 'p2_s09_joint_checker' && (
            <Sequence from={beatFrame(beatsPart2.p2_s09_joint_checker.passed)} durationInFrames={25}>
              <Audio src={staticFile('audio_fx/passed_chime.mp3')} volume={0.65} />
            </Sequence>
          )}

          {s.id === 'p2_s01_intro' && <P2S01Intro subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p2_s02_gasket_types' && <P2S02GasketTypes subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p2_s03_spw_anatomy' && <P2S03SpwAnatomy subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p2_s04_spw_marking' && <P2S04SpwMarking subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p2_s05_color_codes' && <P2S05ColorCodes subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p2_s06_kamprofile' && <P2S06Kamprofile subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p2_s07_good_condition' && <P2S07GoodCondition subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p2_s08_documents' && <P2S08Documents subtitle={s.subtitle} durFrames={s.durationInFrames} />}
          {s.id === 'p2_s09_joint_checker' && <P2S09JointChecker subtitle={s.subtitle} durFrames={s.durationInFrames} />}

          <DocControlFooterPart2 dark={s.id === 'p2_s01_intro'} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
