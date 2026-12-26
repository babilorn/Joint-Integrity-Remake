import React, { useMemo } from 'react';
import * as THREE from 'three';
import { SpiralWoundGasket3D, WeldNeckFlange3D } from './FlangeHardware';

/* -------------------------------------------------------------------------- */
/*  Helper: Stamped End-Cap CanvasTexture (e.g., "B7", "B7M", "B8M", "2H")    */
/* -------------------------------------------------------------------------- */
function useStampTexture(code: string, bgHex = '#64748B', accentHex = '#F97316') {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
      grad.addColorStop(0, '#CBD5E1');
      grad.addColorStop(0.7, bgHex);
      grad.addColorStop(1, '#334155');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);

      // Machined concentric turning rings
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 3;
      for (let r = 45; r < 240; r += 32) {
        ctx.beginPath();
        ctx.arc(256, 256, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Stamped border ring
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(256, 256, 195, 0, Math.PI * 2);
      ctx.stroke();

      // Stamped ASTM code
      ctx.font = 'bold 132px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.fillText(code, 260, 260);
      ctx.fillStyle = '#0B132B';
      ctx.fillText(code, 256, 256);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [code, bgHex, accentHex]);
}

/* -------------------------------------------------------------------------- */
/*  1. High-Detail PBR Stud Bolt + Heavy Hex Nut (S01, S02)                   */
/* -------------------------------------------------------------------------- */
export const StudBoltWithNut3D: React.FC<{
  boltCode?: string;
  nutCode?: string;
  steelColor?: string;
  highlightStamp?: boolean;
  nutOffset?: number;
}> = ({
  boltCode = 'B7',
  nutCode = '2H',
  steelColor = '#8FA3B8',
  highlightStamp = false,
  nutOffset = 0.85,
}) => {
  const stampTex = useStampTexture(boltCode, steelColor, highlightStamp ? '#F97316' : '#38BDF8');
  const threadPositions = useMemo(() => {
    const arr: number[] = [];
    for (let x = -2.05; x <= 2.05; x += 0.13) arr.push(x);
    return arr;
  }, []);

  return (
    <group>
      {/* Core Stud Shaft */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.34, 0.34, 4.4, 36]} />
        <meshStandardMaterial color={steelColor} metalness={0.86} roughness={0.26} />
      </mesh>

      {/* Machined Helical Thread Ridges */}
      {threadPositions.map((x, idx) => (
        <mesh key={idx} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.345, 0.036, 10, 32]} />
          <meshStandardMaterial color={steelColor} metalness={0.88} roughness={0.22} />
        </mesh>
      ))}

      {/* Chamfered Right Stamped End Cap (faces +X) */}
      <mesh position={[2.21, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.34, 36]} />
        <meshStandardMaterial
          map={stampTex}
          metalness={0.72}
          roughness={0.3}
          emissive={highlightStamp ? '#F97316' : '#000000'}
          emissiveIntensity={highlightStamp ? 0.35 : 0}
        />
      </mesh>
      {highlightStamp && (
        <mesh position={[2.22, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.44, 0.035, 12, 36]} />
          <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={1.3} />
        </mesh>
      )}

      {/* Heavy Hex Nut (Right) */}
      <group position={[nutOffset, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.74, 0.74, 0.68, 6]} />
          <meshStandardMaterial
            color={steelColor}
            metalness={0.84}
            roughness={0.28}
            emissive={highlightStamp ? '#38BDF8' : '#000000'}
            emissiveIntensity={highlightStamp ? 0.22 : 0}
          />
        </mesh>
        {/* Inner Plain Washer / Bearing Face (faces inward -X) */}
        <mesh position={[-0.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.62, 0.62, 0.04, 36]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.92} roughness={0.16} />
        </mesh>
        {/* Outer Stamped Marking Ring (faces outward +X, showing 2H zone) */}
        <mesh position={[0.35, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.52, 0.035, 12, 36]} />
          <meshStandardMaterial
            color={highlightStamp ? '#F97316' : '#38BDF8'}
            emissive={highlightStamp ? '#F97316' : '#38BDF8'}
            emissiveIntensity={highlightStamp ? 1.2 : 0.4}
          />
        </mesh>
      </group>

      {/* Left Companion Heavy Hex Nut */}
      <group position={[-1.05, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.74, 0.74, 0.68, 6]} />
          <meshStandardMaterial color="#64748B" metalness={0.84} roughness={0.3} />
        </mesh>
        <mesh position={[0.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.62, 0.62, 0.04, 36]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.18} />
        </mesh>
      </group>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  2. Hex Nut Orientation & Heavy vs Light Nut Comparison (S03)              */
/* -------------------------------------------------------------------------- */
export const NutOrientationCompare3D: React.FC<{
  showMarkupOut: boolean;
  showBearingIn: boolean;
  showHeavyCompare: boolean;
}> = ({ showMarkupOut, showBearingIn, showHeavyCompare }) => {
  const stampTex = useStampTexture('B7', '#64748B', '#F97316');

  return (
    <group>
      {/* Flange Seating Plate on Left (-X) */}
      <mesh position={[-0.95, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.55, 1.55, 0.42, 40]} />
        <meshStandardMaterial color="#475569" metalness={0.78} roughness={0.36} />
      </mesh>

      {/* Stud Bolt Shaft protruding right (+X) */}
      <mesh position={[0.25, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.34, 0.34, 3.0, 32]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.86} roughness={0.25} />
      </mesh>
      {[-0.4, -0.24, -0.08, 0.08, 0.24, 0.4, 0.56, 0.72, 0.88, 1.04, 1.2, 1.36, 1.52].map((x, i) => (
        <mesh key={i} position={[x, 0.25, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.345, 0.032, 8, 28]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.88} roughness={0.22} />
        </mesh>
      ))}
      <mesh position={[1.76, 0.25, 0]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.34, 32]} />
        <meshStandardMaterial map={stampTex} metalness={0.75} roughness={0.28} />
      </mesh>

      {/* Heavy Hex Nut Properly Oriented */}
      <group position={[0.05, 0.25, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.82, 0.82, 0.76, 6]} />
          <meshStandardMaterial color="#7CC4FA" metalness={0.85} roughness={0.26} />
        </mesh>

        {/* INNER Flat Surface / Plain Area (Bearing Surface facing -X) */}
        <mesh position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.7, 0.7, 0.06, 36]} />
          <meshStandardMaterial
            color={showBearingIn ? '#10B981' : '#E2E8F0'}
            emissive={showBearingIn ? '#10B981' : '#000000'}
            emissiveIntensity={showBearingIn ? 1.1 : 0}
            metalness={0.88}
            roughness={0.18}
          />
        </mesh>

        {/* OUTER Mark-up Stamped Side (facing +X, matching stamped stud end) */}
        <mesh position={[0.4, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.56, 0.05, 12, 36]} />
          <meshStandardMaterial
            color={showMarkupOut ? '#F97316' : '#CBD5E1'}
            emissive={showMarkupOut ? '#F97316' : '#000000'}
            emissiveIntensity={showMarkupOut ? 1.3 : 0}
          />
        </mesh>
      </group>

      {/* Bottom Comparison: Heavy Hex Nut (✓) vs Thin Light Nut (✕) */}
      {showHeavyCompare && (
        <group position={[0.1, -1.55, 0]}>
          {/* Heavy Nut (Left - Green Halo) */}
          <group position={[-0.95, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.55, 0.55, 0.56, 6]} />
              <meshStandardMaterial color="#34D399" metalness={0.82} roughness={0.26} emissive="#10B981" emissiveIntensity={0.35} />
            </mesh>
          </group>
          {/* Light Nut (Right - Thin + Red Halo) */}
          <group position={[0.95, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.46, 0.46, 0.28, 6]} />
              <meshStandardMaterial color="#F87171" metalness={0.75} roughness={0.35} emissive="#EF4444" emissiveIntensity={0.65} />
            </mesh>
          </group>
        </group>
      )}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  3. Hooke's Law 3-Phase Bolt Stretch & Necking 3D (S04)                    */
/* -------------------------------------------------------------------------- */
export const BoltStretchHooke3D: React.FC<{
  phase: 'elastic' | 'plastic' | 'fracture';
  stretchProgress: number; // 0 to 1
}> = ({ phase, stretchProgress }) => {
  const color = phase === 'elastic' ? '#10B981' : phase === 'plastic' ? '#F59E0B' : '#EF4444';
  const ext = stretchProgress * 0.65;

  return (
    <group>
      {phase !== 'fracture' ? (
        <>
          {/* Left & Right Grip Ends */}
          <mesh position={[-1.45 - ext * 0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.42, 0.42, 1.1, 32]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.85} roughness={0.28} />
          </mesh>
          <mesh position={[1.45 + ext * 0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.42, 0.42, 1.1, 32]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.85} roughness={0.28} />
          </mesh>

          {/* Center Gauge Section (necks down in Plastic phase) */}
          <mesh position={[-0.45 - ext * 0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[phase === 'plastic' ? 0.24 : 0.36, 0.38, 0.9 + ext * 0.5, 32]} />
            <meshStandardMaterial color={color} metalness={0.78} roughness={0.28} emissive={color} emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[0.45 + ext * 0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.38, phase === 'plastic' ? 0.24 : 0.36, 0.9 + ext * 0.5, 32]} />
            <meshStandardMaterial color={color} metalness={0.78} roughness={0.28} emissive={color} emissiveIntensity={0.45} />
          </mesh>
        </>
      ) : (
        <>
          {/* Fractured Separated Halves */}
          <mesh position={[-1.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.4, 1.9, 32]} />
            <meshStandardMaterial color="#EF4444" metalness={0.75} roughness={0.35} emissive="#EF4444" emissiveIntensity={0.55} />
          </mesh>
          <mesh position={[1.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.4, 0.18, 1.9, 32]} />
            <meshStandardMaterial color="#EF4444" metalness={0.75} roughness={0.35} emissive="#EF4444" emissiveIntensity={0.55} />
          </mesh>
        </>
      )}

      {/* Left & Right Heavy Hex Nuts Acting as Tension Grips */}
      <mesh position={[-1.75 - ext * 0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.78, 0.78, 0.65, 6]} />
        <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[1.75 + ext * 0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.78, 0.78, 0.65, 6]} />
        <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.3} />
      </mesh>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  4. Friction Loss & Anti-Seize Lubrication 3D (S05)                        */
/* -------------------------------------------------------------------------- */
export const FrictionLossBolt3D: React.FC<{
  highlightNutFace: boolean;
  highlightThreads: boolean;
  lubricated: boolean;
}> = ({ highlightNutFace, highlightThreads, lubricated }) => {
  return (
    <group>
      {/* Flange Wall Section */}
      <mesh position={[-0.75, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.65, 1.65, 0.7, 40]} />
        <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.36} />
      </mesh>

      {/* Stud Bolt Shaft (turns silvery-graphite Molykote coat when lubricated) */}
      <mesh position={[0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.35, 3.4, 32]} />
        <meshStandardMaterial
          color={lubricated ? '#38BDF8' : highlightThreads ? '#F97316' : '#94A3B8'}
          emissive={lubricated ? '#0284C7' : highlightThreads ? '#F97316' : '#000000'}
          emissiveIntensity={lubricated ? 0.55 : highlightThreads ? 0.75 : 0}
          metalness={0.88}
          roughness={lubricated ? 0.14 : 0.3}
        />
      </mesh>

      {/* 40% Thread Friction Zone Ring */}
      {(highlightThreads || lubricated) && (
        <mesh position={[0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.42, 0.42, 1.1, 32, 1, true]} />
          <meshStandardMaterial
            color={lubricated ? '#38BDF8' : '#F59E0B'}
            emissive={lubricated ? '#38BDF8' : '#F59E0B'}
            emissiveIntensity={0.9}
            transparent
            opacity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Heavy Hex Nut */}
      <mesh position={[0.05, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.8, 0.8, 0.72, 6]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.85} roughness={0.28} />
      </mesh>

      {/* 50% Nut Face Friction Ring (between Nut & Flange) */}
      <mesh position={[-0.35, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.64, 0.085, 16, 40]} />
        <meshStandardMaterial
          color={lubricated ? '#10B981' : highlightNutFace ? '#EF4444' : '#64748B'}
          emissive={lubricated ? '#10B981' : highlightNutFace ? '#EF4444' : '#000000'}
          emissiveIntensity={lubricated || highlightNutFace ? 1.2 : 0}
        />
      </mesh>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  5. Good Condition vs Rusted/Bent Bolt 3D (S06)                            */
/* -------------------------------------------------------------------------- */
export const BoltConditionCompare3D: React.FC<{ showDefects: boolean }> = ({ showDefects }) => {
  return (
    <group>
      {/* Top: Clean Properly Stored Stud Bolt + Heavy Nut */}
      <group position={[0, 0.95, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.28, 0.28, 3.3, 32]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.2} emissive="#10B981" emissiveIntensity={0.18} />
        </mesh>
        <mesh position={[0.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.58, 0.58, 0.54, 6]} />
          <meshStandardMaterial color="#34D399" metalness={0.85} roughness={0.24} />
        </mesh>
      </group>

      {/* Bottom: Corroded, Bent & Necked Defective Bolt */}
      <group position={[0, -0.95, 0]} rotation={[0, 0, showDefects ? 0.11 : 0]}>
        <mesh position={[-0.75, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.2, 0.28, 1.5, 24]} />
          <meshStandardMaterial
            color={showDefects ? '#9A3412' : '#64748B'}
            metalness={0.35}
            roughness={0.88}
            emissive={showDefects ? '#EF4444' : '#000000'}
            emissiveIntensity={showDefects ? 0.35 : 0}
          />
        </mesh>
        <mesh position={[0.75, 0.08, 0]} rotation={[0, 0, Math.PI / 2 + 0.14]}>
          <cylinderGeometry args={[0.28, 0.2, 1.5, 24]} />
          <meshStandardMaterial
            color={showDefects ? '#7C2D12' : '#64748B'}
            metalness={0.3}
            roughness={0.92}
            emissive={showDefects ? '#EF4444' : '#000000'}
            emissiveIntensity={showDefects ? 0.35 : 0}
          />
        </mesh>
      </group>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  6. Bolt Engagement Macro 3D: >= 1 Full Thread vs Recessed Corrosion (S07) */
/* -------------------------------------------------------------------------- */
export const BoltEngagementMacro3D: React.FC<{
  showStressZone: boolean;
  recessedBad: boolean;
}> = ({ showStressZone, recessedBad }) => {
  // When good: stud end protrudes +0.72 past nut outer face (+0.55) -> ~2 full threads visible!
  // When recessedBad: stud end stops inside nut (+0.22) leaving cavity for water!
  const studLength = recessedBad ? 2.45 : 3.25;
  const studCenterX = recessedBad ? -0.52 : -0.12;

  return (
    <group>
      {/* Flange Wall (-X) */}
      <mesh position={[-1.05, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.6, 1.6, 0.65, 40]} />
        <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.35} />
      </mesh>

      {/* Stud Bolt Shaft */}
      <mesh position={[studCenterX, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.38, 0.38, studLength, 36]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.88} roughness={0.22} />
      </mesh>

      {/* Visible Protruding Full Threads (+X past Nut outer face at x = +0.55) */}
      {!recessedBad &&
        [0.66, 0.82, 0.98, 1.14, 1.3].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.39, 0.045, 12, 36]} />
            <meshStandardMaterial color="#34D399" emissive="#10B981" emissiveIntensity={0.85} metalness={0.85} roughness={0.2} />
          </mesh>
        ))}

      {/* Translucent Heavy Hex Nut so internal 3-thread Stress Zone / Recessed Cavity is visible */}
      <mesh position={[-0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.88, 0.88, 1.26, 6]} />
        <meshStandardMaterial
          color={recessedBad ? '#F87171' : '#7CC4FA'}
          metalness={0.75}
          roughness={0.25}
          transparent
          opacity={showStressZone || recessedBad ? 0.52 : 0.92}
        />
      </mesh>

      {/* Max Stress Profile on First 3 Engaged Threads inside Nut */}
      {showStressZone && !recessedBad && (
        <group>
          {[-0.56, -0.38, -0.2].map((x, idx) => (
            <mesh key={idx} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.42, 0.06, 12, 36]} />
              <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={1.5 - idx * 0.35} />
            </mesh>
          ))}
        </group>
      )}

      {/* Recessed Cavity Trapped Water & Rust Pocket */}
      {recessedBad && (
        <mesh position={[0.32, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.42, 0.42, 0.44, 32]} />
          <meshStandardMaterial color="#EA580C" emissive="#EF4444" emissiveIntensity={1.1} transparent opacity={0.82} />
        </mesh>
      )}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  7. Mixed Material Flange Warning vs Uniform Joint Checker Pass 3D (S08/10)*/
/* -------------------------------------------------------------------------- */
export const BoltedFlangeInspection3D: React.FC<{
  mode: 'mixed_danger' | 'documents' | 'inspection';
  activeStep?: number;
  passed?: boolean;
}> = ({ mode, activeStep = 0, passed = false }) => {
  const boltAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <group>
      <WeldNeckFlange3D
        side="left"
        position={[-0.08, 0, 0]}
        steelColor={passed ? '#34D399' : '#8FA3B8'}
        highlight={passed}
        highlightColor="#10B981"
      />
      <WeldNeckFlange3D
        side="right"
        position={[0.08, 0, 0]}
        steelColor={passed ? '#34D399' : '#7CC4FA'}
        highlight={passed}
        highlightColor="#10B981"
      />
      <SpiralWoundGasket3D highlight={passed} />

      {/* 8 Stud Bolts + Heavy Hex Nuts around Bolt Circle */}
      {boltAngles.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const y = Math.cos(rad) * 1.44;
        const z = Math.sin(rad) * 1.44;

        const isMixedOdd = mode === 'mixed_danger' && idx % 2 === 1;
        const isStepActive = mode === 'inspection' && !passed && idx % 6 === activeStep % 6;

        const boltCol = passed
          ? '#34D399'
          : isMixedOdd
          ? '#F97316'
          : isStepActive
          ? '#38BDF8'
          : '#CBD5E1';

        return (
          <group key={deg} position={[0, y, z]}>
            {/* Stud Bolt */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.095, 0.095, 1.38, 16]} />
              <meshStandardMaterial
                color={boltCol}
                metalness={0.88}
                roughness={0.24}
                emissive={passed ? '#10B981' : isMixedOdd ? '#EF4444' : isStepActive ? '#F97316' : '#000000'}
                emissiveIntensity={passed ? 0.5 : isMixedOdd ? 0.9 : isStepActive ? 1.1 : 0}
              />
            </mesh>
            {/* Left & Right Heavy Hex Nuts */}
            <mesh position={[-0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.175, 0.175, 0.18, 6]} />
              <meshStandardMaterial color={boltCol} metalness={0.85} roughness={0.28} />
            </mesh>
            <mesh position={[0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.175, 0.175, 0.18, 6]} />
              <meshStandardMaterial color={boltCol} metalness={0.85} roughness={0.28} />
            </mesh>
          </group>
        );
      })}

      {/* Galvanic / Thermal Leak Warning Halo in Mixed Mode */}
      {mode === 'mixed_danger' && (
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.62, 0.08, 16, 48]} />
          <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={1.2} transparent opacity={0.75} />
        </mesh>
      )}
    </group>
  );
};
