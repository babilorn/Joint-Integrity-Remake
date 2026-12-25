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
import timings from './timings.json';
import { COLORS, FONT_MONO, FONT_SANS } from './theme';
import { EngineerAvatar } from './components/EngineerAvatar';
import { CheckSheetCard, IsoDrawingCard, IsolationSheetCard } from './components/DocumentsBoard';
import {
  CenterlineDiagram,
  InspectionRowCard,
  ParallelismDiagram,
} from './components/AlignmentDiagrams';

/* -------------------------------------------------------------------------- */
/*  Shared Chrome: Blueprint Grid Background, Top Header, Lower Subtitle Pill */
/* -------------------------------------------------------------------------- */
const BlueprintBg: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <AbsoluteFill
    style={{
      backgroundColor: dark ? COLORS.navyDark : COLORS.bgLight,
      backgroundImage: dark
        ? `linear-gradient(to right, rgba(56,189,248,0.07) 1px, transparent 1px),
           linear-gradient(to bottom, rgba(56,189,248,0.07) 1px, transparent 1px)`
        : `linear-gradient(to right, ${COLORS.bgGrid} 1px, transparent 1px),
           linear-gradient(to bottom, ${COLORS.bgGrid} 1px, transparent 1px)`,
      backgroundSize: '48px 48px',
    }}
  />
);

const TopHeaderBar: React.FC<{ sectionLabel: string; stepIndex: number }> = ({
  sectionLabel,
  stepIndex,
}) => (
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 74,
      background: 'rgba(255, 255, 255, 0.94)',
      borderBottom: `2px solid ${COLORS.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 54px',
      zIndex: 10,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div
        style={{
          width: 14,
          height: 34,
          borderRadius: 4,
          background: COLORS.orange,
        }}
      />
      <div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 2,
            color: COLORS.blue,
            fontFamily: FONT_MONO,
          }}
        >
          JOINT INTEGRITY • PART 1/4
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.navy }}>
          {sectionLabel}
        </div>
      </div>
    </div>

    {/* Step Progress Dots */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <div
          key={n}
          style={{
            width: n === stepIndex ? 34 : 12,
            height: 12,
            borderRadius: 999,
            background:
              n < stepIndex
                ? COLORS.green
                : n === stepIndex
                  ? COLORS.orange
                  : '#CBD5E1',
          }}
        />
      ))}
      <div
        style={{
          marginLeft: 14,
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

const SubtitlePill: React.FC<{ text: string }> = ({ text }) => {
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
        zIndex: 20,
      }}
    >
      <div
        style={{
          background: 'rgba(11, 19, 43, 0.90)',
          color: COLORS.white,
          padding: '13px 30px',
          borderRadius: 14,
          border: '1.5px solid rgba(56, 189, 248, 0.35)',
          fontSize: 21,
          fontWeight: 600,
          textAlign: 'center',
          maxWidth: 1600,
          boxShadow: '0 10px 26px rgba(11, 19, 43, 0.25)',
        }}
      >
        {text}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Scene 1: Dark Industrial Blueprint Intro                                  */
/* -------------------------------------------------------------------------- */
const SceneIntro: React.FC<{ subtitle: string }> = ({ subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  const badgeIn = spring({ frame, fps, config: { damping: 16 } });
  const rot = frame * 0.45;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <BlueprintBg dark />
      {/* Subtle glowing flange schematic watermark */}
      <svg
        width="680"
        height="680"
        viewBox="0 0 680 680"
        style={{
          position: 'absolute',
          right: -120,
          top: 190,
          opacity: 0.14,
          transform: `rotate(${rot}deg)`,
        }}
      >
        <circle cx="340" cy="340" r="280" stroke="#38BDF8" strokeWidth="6" fill="none" />
        <circle cx="340" cy="340" r="160" stroke="#38BDF8" strokeWidth="4" strokeDasharray="16 12" fill="none" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => {
          const rad = (d * Math.PI) / 180;
          return (
            <circle
              key={d}
              cx={340 + Math.cos(rad) * 220}
              cy={340 + Math.sin(rad) * 220}
              r="20"
              stroke="#F97316"
              strokeWidth="4"
              fill="none"
            />
          );
        })}
      </svg>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 130px',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            background: 'rgba(249, 115, 22, 0.16)',
            border: `1.5px solid ${COLORS.orange}`,
            color: '#FDBA74',
            padding: '10px 22px',
            borderRadius: 999,
            width: 'fit-content',
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 1.5,
            opacity: badgeIn,
            transform: `translateY(${(1 - badgeIn) * 16}px)`,
          }}
        >
          ● JOINT INTEGRITY TRAINING • PART 1/4 REMAKE
        </div>

        <h1
          style={{
            color: COLORS.white,
            fontSize: 78,
            fontWeight: 800,
            lineHeight: 1.18,
            marginTop: 28,
            maxWidth: 1320,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 28}px)`,
          }}
        >
          เอกสารที่จำเป็น <span style={{ color: COLORS.orange }}>&amp;</span>
          <br />
          การตรวจสอบ Flange Alignment
        </h1>

        <div
          style={{
            marginTop: 26,
            fontSize: 30,
            color: '#CBD5E1',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            opacity: titleIn,
          }}
        >
          <span
            style={{
              background: COLORS.blue,
              color: COLORS.white,
              padding: '6px 16px',
              borderRadius: 8,
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: 22,
            }}
          >
            ASME PCC-1
          </span>
          <span>Isolation Blind List • ISO Drawing • Flange Assembly Check Sheet</span>
        </div>
      </div>

      <SubtitlePill text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  Scenes 2, 3, 4: Required Documents Layout (Engineer + Checklist + Board)  */
/* -------------------------------------------------------------------------- */
const SceneRequiredDoc: React.FC<{
  docStep: 1 | 2 | 3;
  subtitle: string;
}> = ({ docStep, subtitle }) => {
  const docs = [
    { num: 1, title: 'Isolation Blind List', desc: 'ตำแหน่ง จำนวน ขนาด & Class Rating' },
    { num: 2, title: 'ISO Drawing', desc: 'เทียบ Spec กับ Blind List & หน้างานจริง' },
    { num: 3, title: 'Flange Assembly Check Sheet', desc: 'บันทึกค่าจริง & Flange Alignment' },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <BlueprintBg />
      <TopHeaderBar sectionLabel="เอกสารที่จำเป็นก่อนประกอบหน้าแปลน" stepIndex={docStep} />

      <div
        style={{
          position: 'absolute',
          top: 102,
          left: 54,
          right: 54,
          bottom: 105,
          display: 'grid',
          gridTemplateColumns: '480px 1fr',
          gap: 38,
          alignItems: 'center',
        }}
      >
        {/* Left Column: Checklist + Animated Engineer */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '100%',
            paddingTop: 10,
          }}
        >
          {/* 3-Item Checklist Card */}
          <div
            style={{
              background: COLORS.white,
              borderRadius: 18,
              border: `2px solid ${COLORS.border}`,
              padding: '20px 22px',
              boxShadow: '0 14px 32px rgba(15, 23, 42, 0.06)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 800, color: COLORS.blue, fontFamily: FONT_MONO }}>
              REQUIRED DOCUMENTS (3 ITEMS)
            </div>
            {docs.map((d) => {
              const active = d.num === docStep;
              const done = d.num < docStep;
              return (
                <div
                  key={d.num}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: active ? COLORS.orangeSoft : done ? COLORS.greenSoft : '#F8FAFC',
                    border: active
                      ? `2px solid ${COLORS.orange}`
                      : done
                        ? `1.5px solid ${COLORS.green}`
                        : `1px solid #E2E8F0`,
                    opacity: d.num > docStep ? 0.48 : 1,
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: active ? COLORS.orange : done ? COLORS.green : '#CBD5E1',
                      color: COLORS.white,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      flexShrink: 0,
                    }}
                  >
                    {done ? '✓' : `0${d.num}`}
                  </div>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.navy }}>
                      {d.title}
                    </div>
                    <div style={{ fontSize: 14, color: COLORS.slate }}>{d.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Engineer Avatar positioned cleanly at bottom-left */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
            <EngineerAvatar scale={0.96} gesturing />
          </div>
        </div>

        {/* Right Column: Active Document Showcase */}
        <div>
          {docStep === 1 && <IsolationSheetCard />}
          {docStep === 2 && <IsoDrawingCard />}
          {docStep === 3 && <CheckSheetCard />}
        </div>
      </div>

      <SubtitlePill text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  Scenes 5 & 6: Joint Checker Trick Point (ASME PCC-1 Alignment Dashboard)  */
/* -------------------------------------------------------------------------- */
const SceneTrickPoint: React.FC<{
  mode: 'centerline' | 'parallelism';
  subtitle: string;
}> = ({ mode, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftIn = spring({ frame, fps, config: { damping: 16 } });
  const isParallel = mode === 'parallelism';

  return (
    <AbsoluteFill style={{ fontFamily: FONT_SANS }}>
      <BlueprintBg />
      <TopHeaderBar
        sectionLabel="Joint Checker Trick Point — Inspection Follow ASME PCC-1"
        stepIndex={isParallel ? 5 : 4}
      />

      <div
        style={{
          position: 'absolute',
          top: 104,
          left: 54,
          right: 54,
          bottom: 105,
          display: 'grid',
          gridTemplateColumns: '520px 1fr',
          gap: 34,
          alignItems: 'stretch',
        }}
      >
        {/* Left Column: Target Header + Two ASME Criterion Cards */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            transform: `translateX(${(1 - leftIn) * -26}px)`,
            opacity: leftIn,
          }}
        >
          {/* Bullseye Title Card */}
          <div
            style={{
              background: COLORS.navyDark,
              color: COLORS.white,
              borderRadius: 18,
              padding: '22px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              boxShadow: '0 14px 30px rgba(11, 19, 43, 0.16)',
            }}
          >
            {/* Target SVG Icon */}
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ flexShrink: 0 }}>
              <circle cx="32" cy="32" r="28" stroke="#F97316" strokeWidth="4" />
              <circle cx="32" cy="32" r="18" stroke="#38BDF8" strokeWidth="4" />
              <circle cx="32" cy="32" r="7" fill="#F97316" />
              <line x1="32" y1="32" x2="56" y2="8" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            <div>
              <div style={{ fontSize: 13, color: COLORS.blueBright, fontWeight: 700, fontFamily: FONT_MONO }}>
                ITEM 1 • FLANGE ALIGNMENT
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.2 }}>
                Joint Checker Trick Point
              </div>
              <div style={{ fontSize: 15, color: '#94A3B8', marginTop: 2 }}>
                เกณฑ์ตรวจสอบตามมาตรฐาน ASME PCC-1
              </div>
            </div>
          </div>

          {/* Criterion 1: Centerline High/Low */}
          <div
            style={{
              background: !isParallel ? COLORS.white : '#F8FAFC',
              borderRadius: 18,
              padding: '22px 24px',
              border: !isParallel ? `3px solid ${COLORS.orange}` : `1.5px solid ${COLORS.green}`,
              boxShadow: !isParallel ? '0 16px 36px rgba(249, 115, 22, 0.14)' : 'none',
              opacity: !isParallel ? 1 : 0.72,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 19, fontWeight: 800, color: COLORS.navy }}>
                1. Centerline High / Low
              </span>
              <span
                style={{
                  background: !isParallel ? COLORS.orange : COLORS.green,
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
              ยอมให้หน้าแปลนเยื้องกันได้ไม่เกิน <strong>1.5 mm (1/16&quot;)</strong> โดยวัดที่{' '}
              <strong>4 มุมรอบขอบ OD หน้าแปลน</strong> ทำมุมห่างกัน <strong>90°</strong> และยึดค่าที่มากที่สุด
            </p>
            <div
              style={{
                marginTop: 12,
                padding: '8px 14px',
                borderRadius: 10,
                background: COLORS.orangeSoft,
                color: '#9A3412',
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              ตัวอย่างค่าจริง (Actual): 0.5 mm → ผ่านเกณฑ์
            </div>
          </div>

          {/* Criterion 2: Parallelism */}
          <div
            style={{
              background: isParallel ? COLORS.white : '#F8FAFC',
              borderRadius: 18,
              padding: '22px 24px',
              border: isParallel ? `3px solid ${COLORS.orange}` : `1.5px solid ${COLORS.border}`,
              boxShadow: isParallel ? '0 16px 36px rgba(249, 115, 22, 0.14)' : 'none',
              opacity: isParallel ? 1 : 0.42,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 19, fontWeight: 800, color: COLORS.navy }}>
                2. Parallelism (ความขนาน)
              </span>
              <span
                style={{
                  background: isParallel ? COLORS.orange : '#94A3B8',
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
              ยอมให้ผลต่างระหว่างระยะช่องว่างที่ <strong>กว้างสุดและแคบสุด</strong> ของหน้าแปลน 2 ฝั่งตรงข้ามกันไม่เกิน{' '}
              <strong>0.8 mm (1/32&quot;)</strong>
            </p>
            {isParallel && (
              <div
                style={{
                  marginTop: 12,
                  padding: '8px 14px',
                  borderRadius: 10,
                  background: COLORS.greenSoft,
                  color: '#047857',
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                ตัวอย่างค่าจริง (Actual): 0 mm → ✓ PASSED
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Zoomed Inspection Row + Animated Engineering Diagram */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, justifyContent: 'center' }}>
          <InspectionRowCard
            activeField={mode}
            showCenterlineVal={isParallel || frame > 180}
            showParallelismVal={isParallel && frame > 170}
            showPassed={isParallel && frame > 200}
          />
          {!isParallel ? <CenterlineDiagram /> : <ParallelismDiagram />}
        </div>
      </div>

      <SubtitlePill text={subtitle} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  Master Composition                                                        */
/* -------------------------------------------------------------------------- */
export const JointIntegrityPilot: React.FC = () => {
  let cursor = 0;
  const scenesWithStart = timings.map((s) => {
    const start = cursor;
    cursor += s.durationInFrames;
    return { ...s, start };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgLight }}>
      {scenesWithStart.map((s) => (
        <Sequence key={s.id} from={s.start} durationInFrames={s.durationInFrames}>
          {/* Voiceover audio track with slight 0.25s lead-in */}
          <Sequence from={8}>
            <Audio src={staticFile(s.audioFile)} volume={1.0} />
          </Sequence>

          {s.id === 'scene1_intro' && <SceneIntro subtitle={s.subtitle} />}
          {s.id === 'scene2_isolation_blind' && <SceneRequiredDoc docStep={1} subtitle={s.subtitle} />}
          {s.id === 'scene3_iso_drawing' && <SceneRequiredDoc docStep={2} subtitle={s.subtitle} />}
          {s.id === 'scene4_check_sheet' && <SceneRequiredDoc docStep={3} subtitle={s.subtitle} />}
          {s.id === 'scene5_centerline' && <SceneTrickPoint mode="centerline" subtitle={s.subtitle} />}
          {s.id === 'scene6_parallelism' && <SceneTrickPoint mode="parallelism" subtitle={s.subtitle} />}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
