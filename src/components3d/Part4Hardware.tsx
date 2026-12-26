import React, { useMemo } from 'react';
import * as THREE from 'three';
import {
  SpiralWoundGasket3D,
  TaperGauge3D,
  WeldNeckFlange3D,
} from './FlangeHardware';

// ASME PCC-1 8-Bolt Star Pattern: Bolt #1..#8 angular positions in degrees (0 = Top +Y, 90 = Right +Z)
const STAR_ORDER_ANGLES = [0, 180, 90, 270, 45, 225, 135, 315];

function useNumberBadgeTexture(label: string, bgHex: string) {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = bgHex;
      ctx.beginPath();
      ctx.arc(64, 64, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 68px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 64, 67);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [label, bgHex]);
}

/* -------------------------------------------------------------------------- */
/*  1. Hero Flange Joint + Hydraulic Torque Wrench Cassette (S01)             */
/* -------------------------------------------------------------------------- */
export const TorqueFlangeHero3D: React.FC<{ activeBoltIdx: number; toolSwingRad: number }> = ({
  activeBoltIdx,
  toolSwingRad,
}) => {
  const boltAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <group>
      <WeldNeckFlange3D side="left" position={[-0.08, 0, 0]} />
      <WeldNeckFlange3D side="right" position={[0.08, 0, 0]} />
      <SpiralWoundGasket3D />

      {boltAngles.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const y = Math.cos(rad) * 1.44;
        const z = Math.sin(rad) * 1.44;
        const isActive = idx === activeBoltIdx % 8;

        return (
          <group key={deg} position={[0, y, z]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.095, 0.095, 1.38, 16]} />
              <meshStandardMaterial
                color={isActive ? '#FDBA74' : '#CBD5E1'}
                metalness={0.88}
                roughness={0.22}
                emissive={isActive ? '#F97316' : '#000000'}
                emissiveIntensity={isActive ? 1.1 : 0}
              />
            </mesh>
            <mesh position={[-0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.18, 0.18, 0.18, 6]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.86} roughness={0.26} />
            </mesh>
            <mesh position={[0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.18, 0.18, 0.18, 6]} />
              <meshStandardMaterial
                color={isActive ? '#F97316' : '#94A3B8'}
                emissive={isActive ? '#F97316' : '#000000'}
                emissiveIntensity={isActive ? 0.9 : 0}
                metalness={0.86}
                roughness={0.26}
              />
            </mesh>
          </group>
        );
      })}

      {/* Hydraulic Torque Wrench Head mounted on Top Nut (+0.48, 1.44, 0) */}
      <group position={[0.52, 1.44, 0]} rotation={[toolSwingRad, 0, 0]}>
        {/* Drive Socket Collar */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.28, 0.28, 0.34, 24]} />
          <meshStandardMaterial color="#F97316" metalness={0.65} roughness={0.3} emissive="#F97316" emissiveIntensity={0.35} />
        </mesh>
        {/* Hydraulic Cylinder Body */}
        <mesh position={[0.04, 0.42, 0.28]} rotation={[0.35, 0, 0]}>
          <boxGeometry args={[0.32, 0.85, 0.42]} />
          <meshStandardMaterial color="#EA580C" metalness={0.6} roughness={0.32} />
        </mesh>
        {/* Twin Hydraulic Hose Couplers */}
        <mesh position={[0.04, 0.88, 0.44]}>
          <cylinderGeometry args={[0.09, 0.09, 0.28, 16]} />
          <meshStandardMaterial color="#38BDF8" metalness={0.85} roughness={0.2} emissive="#0284C7" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  2. Clamping Force Equilibrium 3D (S02)                                    */
/* -------------------------------------------------------------------------- */
export const ClampingForceCutaway3D: React.FC<{ compressPulse: number }> = ({ compressPulse }) => {
  return (
    <group>
      <WeldNeckFlange3D side="left" position={[-0.08 + compressPulse * 0.02, 0, 0]} highlight highlightColor="#10B981" />
      <WeldNeckFlange3D side="right" position={[0.08 - compressPulse * 0.02, 0, 0]} highlight highlightColor="#10B981" />
      <SpiralWoundGasket3D highlight />

      {/* Internal Blue Process Fluid Pressure Core */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.66, 0.66, 5.2, 32]} />
        <meshStandardMaterial color="#0284C7" emissive="#38BDF8" emissiveIntensity={0.85} transparent opacity={0.55} />
      </mesh>

      {/* Left & Right Green Clamping Force Compression Rings */}
      <mesh position={[-0.45, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[1.38, 0.07, 16, 48]} />
        <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[0.45, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[1.38, 0.07, 16, 48]} />
        <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  3. GCRP-10 4-Tier Fastener & Tool Selection Showcase 3D (S03)             */
/* -------------------------------------------------------------------------- */
export const Gcrp10ToolsShowcase3D: React.FC<{
  tier: 'white' | 'yellow' | 'green' | 'blue';
}> = ({ tier }) => {
  const boltScale = tier === 'white' ? 0.72 : tier === 'yellow' ? 0.88 : tier === 'green' ? 1.12 : 1.38;
  const accent =
    tier === 'white' ? '#E2E8F0' : tier === 'yellow' ? '#F59E0B' : tier === 'green' ? '#10B981' : '#38BDF8';

  return (
    <group>
      {/* Flange Base Plate */}
      <mesh position={[0, -0.75, 0]}>
        <cylinderGeometry args={[1.9, 1.9, 0.55, 48]} />
        <meshStandardMaterial color="#334155" metalness={0.82} roughness={0.34} />
      </mesh>

      {/* Scaled Stud Bolt & Heavy Hex Nut */}
      <group scale={[boltScale, boltScale, boltScale]} position={[0, 0.25, 0]}>
        <mesh>
          <cylinderGeometry args={[0.32, 0.32, 2.2, 32]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.68, 0.68, 0.62, 6]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.86} roughness={0.26} />
        </mesh>
      </group>

      {/* Tier-Specific 3D Tool Head */}
      {(tier === 'white' || tier === 'yellow') && (
        /* Torque Wrench Handle & Ratchet Head */
        <group position={[0, -0.22, 0]}>
          <mesh>
            <cylinderGeometry args={[0.78 * boltScale, 0.78 * boltScale, 0.42, 24]} />
            <meshStandardMaterial color={accent} metalness={0.75} roughness={0.25} emissive={accent} emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[1.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.13, 0.15, 2.3, 20]} />
            <meshStandardMaterial color={accent} metalness={0.82} roughness={0.22} />
          </mesh>
        </group>
      )}

      {tier === 'green' && (
        /* Hydraulic Torque Cassette Block */
        <group position={[0, -0.1, 0]}>
          <mesh>
            <cylinderGeometry args={[0.92, 0.92, 0.75, 24]} />
            <meshStandardMaterial color="#10B981" metalness={0.7} roughness={0.28} emissive="#10B981" emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[0.95, 0.35, 0]}>
            <boxGeometry args={[1.15, 0.95, 0.75]} />
            <meshStandardMaterial color="#059669" metalness={0.68} roughness={0.3} />
          </mesh>
        </group>
      )}

      {tier === 'blue' && (
        /* Hydraulic Stud Tensioner Bridge & Load Cell Cylinder (>= 2" / H2 Service) */
        <group position={[0, 0.35, 0]}>
          <mesh>
            <cylinderGeometry args={[1.28, 1.28, 1.65, 36]} />
            <meshStandardMaterial
              color="#0284C7"
              metalness={0.72}
              roughness={0.24}
              emissive="#38BDF8"
              emissiveIntensity={0.5}
              transparent
              opacity={0.88}
            />
          </mesh>
          <mesh position={[0, 0.95, 0]}>
            <cylinderGeometry args={[0.95, 0.95, 0.35, 36]} />
            <meshStandardMaterial color="#38BDF8" metalness={0.85} roughness={0.2} emissive="#38BDF8" emissiveIntensity={0.7} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  4. Axial 8-Bolt Star Pattern & Rotational Pass 3D (S04, S05, S06)         */
/* -------------------------------------------------------------------------- */
const NumberedBoltSprite: React.FC<{ num: number; pos: [number, number, number]; active: boolean; done: boolean }> = ({
  num,
  pos,
  active,
  done,
}) => {
  const bg = active ? '#F97316' : done ? '#10B981' : '#334155';
  const tex = useNumberBadgeTexture(String(num), bg);
  return (
    <sprite position={pos} scale={[0.46, 0.46, 1]}>
      <spriteMaterial map={tex} />
    </sprite>
  );
};

export const StarPatternFlange3D: React.FC<{
  activeStarCount: number; // 0..8 bolts tightened in Star order
  rotationalIndex?: number; // -1 if inactive, 0..7 for Round 4 clockwise sweep
}> = ({ activeStarCount, rotationalIndex = -1 }) => {
  // Clockwise angles for Round 4 Rotational Pass
  const clockwiseAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <group>
      <WeldNeckFlange3D side="left" position={[-0.08, 0, 0]} pipeLength={1.8} />
      <WeldNeckFlange3D side="right" position={[0.08, 0, 0]} pipeLength={1.8} />
      <SpiralWoundGasket3D />

      {STAR_ORDER_ANGLES.map((deg, starIdx) => {
        const boltNo = starIdx + 1; // 1..8
        const rad = (deg * Math.PI) / 180;
        const y = Math.cos(rad) * 1.44;
        const z = Math.sin(rad) * 1.44;
        const labelY = Math.cos(rad) * 1.96;
        const labelZ = Math.sin(rad) * 1.96;

        const cwIdx = clockwiseAngles.indexOf(deg);
        const isRotActive = rotationalIndex >= 0 && cwIdx === rotationalIndex % 8;
        const isStarLatest = rotationalIndex < 0 && starIdx === activeStarCount - 1;
        const isDone = rotationalIndex >= 0 ? cwIdx <= rotationalIndex : starIdx < activeStarCount;
        const isActive = isRotActive || isStarLatest;

        return (
          <group key={boltNo}>
            <group position={[0, y, z]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.1, 0.1, 1.38, 16]} />
                <meshStandardMaterial
                  color={isActive ? '#FDBA74' : isDone ? '#34D399' : '#CBD5E1'}
                  metalness={0.88}
                  roughness={0.22}
                />
              </mesh>
              <mesh position={[0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.19, 0.19, 0.2, 6]} />
                <meshStandardMaterial
                  color={isActive ? '#F97316' : isDone ? '#10B981' : '#94A3B8'}
                  emissive={isActive ? '#F97316' : isDone ? '#10B981' : '#000000'}
                  emissiveIntensity={isActive ? 1.3 : isDone ? 0.55 : 0}
                  metalness={0.85}
                  roughness={0.25}
                />
              </mesh>
            </group>

            <NumberedBoltSprite num={boltNo} pos={[0.72, labelY, labelZ]} active={isActive} done={isDone} />
          </group>
        );
      })}

      {/* Round 4 Clockwise Sweep Ring */}
      {rotationalIndex >= 0 && (
        <mesh position={[0.52, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.44, 0.045, 12, 48]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.1} />
        </mesh>
      )}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  5. 4-Point (<12") vs 8-Point (>=14") Flange Gap Measurement 3D (S07)      */
/* -------------------------------------------------------------------------- */
export const FlangeGapMultiPoint3D: React.FC<{ eightPoints: boolean }> = ({ eightPoints }) => {
  const probeAngles = eightPoints ? [0, 45, 90, 135, 180, 225, 270, 315] : [0, 90, 180, 270];

  return (
    <group>
      <WeldNeckFlange3D side="left" position={[-0.14, 0, 0]} />
      <WeldNeckFlange3D side="right" position={[0.14, 0, 0]} />
      <SpiralWoundGasket3D />
      <TaperGauge3D position={[0, 1.88, 0.08]} rotation={[0, 0, 0.12]} />

      {probeAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const y = Math.cos(rad) * 1.78;
        const z = Math.sin(rad) * 1.78;
        return (
          <mesh key={deg} position={[0, y, z]}>
            <sphereGeometry args={[0.13, 20, 20]} />
            <meshStandardMaterial
              color={eightPoints ? '#F97316' : '#38BDF8'}
              emissive={eightPoints ? '#F97316' : '#38BDF8'}
              emissiveIntensity={1.3}
            />
          </mesh>
        );
      })}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  6. Joint Checker Final Test 3D: Brass Hammer & Flashlight Beam (S09)      */
/* -------------------------------------------------------------------------- */
export const JointCheckerFinalTest3D: React.FC<{
  showHammer: boolean;
  showFlashlight: boolean;
  passed: boolean;
  hammerTap: number; // 0..1 oscillation
}> = ({ showHammer, showFlashlight, passed, hammerTap }) => {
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
      <SpiralWoundGasket3D highlight={showFlashlight || passed} />

      {boltAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const y = Math.cos(rad) * 1.44;
        const z = Math.sin(rad) * 1.44;
        return (
          <group key={deg} position={[0, y, z]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.095, 0.095, 1.38, 16]} />
              <meshStandardMaterial color={passed ? '#34D399' : '#CBD5E1'} metalness={0.88} roughness={0.22} />
            </mesh>
            <mesh position={[0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.18, 0.18, 0.18, 6]} />
              <meshStandardMaterial
                color={passed ? '#10B981' : '#94A3B8'}
                emissive={passed ? '#10B981' : '#000000'}
                emissiveIntensity={passed ? 0.6 : 0}
                metalness={0.86}
                roughness={0.25}
              />
            </mesh>
          </group>
        );
      })}

      {/* Brass Inspection Hammer tapping Top Heavy Hex Nut */}
      {showHammer && !passed && (
        <group position={[0.55, 1.78 + hammerTap * 0.25, 0.35]} rotation={[-0.35 + hammerTap * 0.28, 0, 0]}>
          {/* Brass Hammer Head */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.18, 0.62, 24]} />
            <meshStandardMaterial color="#F59E0B" metalness={0.88} roughness={0.22} emissive="#D97706" emissiveIntensity={0.45} />
          </mesh>
          {/* Wooden/Fiberglass Handle */}
          <mesh position={[0, 0.58, 0.32]} rotation={[0.48, 0, 0]}>
            <cylinderGeometry args={[0.065, 0.075, 1.25, 16]} />
            <meshStandardMaterial color="#92400E" roughness={0.6} />
          </mesh>
        </group>
      )}

      {/* Flashlight Cone Inspecting Flange Gap & Gasket */}
      {showFlashlight && !passed && (
        <mesh position={[0, 0.95, 1.55]} rotation={[-1.05, 0, 0]}>
          <coneGeometry args={[0.55, 1.85, 28, 1, true]} />
          <meshStandardMaterial
            color="#FEF08A"
            emissive="#FDE047"
            emissiveIntensity={1.2}
            transparent
            opacity={0.36}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
};
