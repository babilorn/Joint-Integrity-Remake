import React, { useMemo } from 'react';
import * as THREE from 'three';
import {
  SpiralWoundGasket3D,
  StudBoltRing3D,
  WeldNeckFlange3D,
} from './FlangeHardware';

/* -------------------------------------------------------------------------- */
/*  Chapter 2 (S07): 3D Flange with Real Stamped Rim Code Texture             */
/* -------------------------------------------------------------------------- */
export const StampedCodeFlange3D: React.FC = () => {
  const rimTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Brushed forged steel rim background
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, '#64748B');
      grad.addColorStop(0.5, '#94A3B8');
      grad.addColorStop(1, '#475569');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 2048, 256);

      // Subtle machined horizontal lines
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      for (let y = 16; y < 256; y += 16) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(2048, y);
        ctx.stroke();
      }

      // Stamped industrial flange code repeated twice around circumference
      ctx.font = 'bold 56px monospace';
      ctx.textBaseline = 'middle';
      const stamp = '★ MFG  10"  WN RTJ  900  XS  B16.5  B584 Gr.NO6625  ANNEALED   •   ';
      // Embossed shadow + crisp dark etched steel text
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillText(stamp + stamp, 22, 131);
      ctx.fillStyle = '#0B132B';
      ctx.fillText(stamp + stamp, 20, 128);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }, []);

  return (
    <group>
      {/* Main Flange Rim with Stamped Code CanvasTexture on side surface */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.76, 1.76, 0.56, 64, 1, true]} />
        <meshStandardMaterial map={rimTexture} metalness={0.78} roughness={0.32} />
      </mesh>
      {/* Solid Flange Faces & RTJ Ring */}
      <FlangeFaceShowcase3D faceIndex={2} />
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Chapter 1: Flange Leak Alert 3D (Pulsing Hydrocarbon Leak Ring)           */
/* -------------------------------------------------------------------------- */
export const LeakAlertFlange3D: React.FC<{ pulse: number }> = ({ pulse }) => {
  return (
    <group>
      <WeldNeckFlange3D side="left" position={[-0.14, 0, 0]} />
      <WeldNeckFlange3D side="right" position={[0.14, 0, 0]} />
      <StudBoltRing3D />
      {/* Glowing red leak plume/ring escaping between flange faces */}
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[1.55 + pulse * 0.28, 0.14, 16, 48]} />
        <meshStandardMaterial
          color="#EF4444"
          emissive="#EF4444"
          emissiveIntensity={1.2 + pulse * 0.6}
          transparent
          opacity={0.78 - pulse * 0.25}
        />
      </mesh>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Chapter 2: 5 Flange Types 3D Showcase (WN, SO, SW, Threaded, Blind)       */
/* -------------------------------------------------------------------------- */
export const FlangeTypeShowcase3D: React.FC<{
  typeIndex: number; // 0=WN, 1=SO, 2=SW, 3=Threaded, 4=Blind
}> = ({ typeIndex }) => {
  const boltAngles = [0, 45, 90, 135, 180, 225, 270, 315];
  const isBlind = typeIndex === 4;

  return (
    <group>
      {/* Main Flange Disc */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.75, 1.75, 0.45, 48]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.86} roughness={0.26} />
      </mesh>

      {/* Raised Face */}
      <mesh position={[0.26, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.22, 1.22, 0.08, 48]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Type-Specific Hub / Back Geometry */}
      {typeIndex === 0 && (
        /* Weld Neck: long tapered hub */
        <mesh position={[-0.68, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.92, 1.28, 0.92, 40]} />
          <meshStandardMaterial color="#38BDF8" metalness={0.82} roughness={0.28} />
        </mesh>
      )}
      {typeIndex === 1 && (
        /* Slip-On: short straight collar + fillet weld ring */
        <>
          <mesh position={[-0.42, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[1.18, 1.18, 0.4, 40]} />
            <meshStandardMaterial color="#F97316" metalness={0.78} roughness={0.32} />
          </mesh>
          <mesh position={[-0.62, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[1.0, 0.09, 12, 36]} />
            <meshStandardMaterial color="#FDBA74" metalness={0.9} roughness={0.22} />
          </mesh>
        </>
      )}
      {typeIndex === 2 && (
        /* Socket Weld: compact heavy small-bore hub with stepped bore */
        <mesh position={[-0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.98, 1.12, 0.52, 40]} />
          <meshStandardMaterial color="#10B981" metalness={0.8} roughness={0.3} />
        </mesh>
      )}
      {typeIndex === 3 && (
        /* Threaded: hub + visible internal thread rings */
        <>
          <mesh position={[-0.42, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[1.14, 1.14, 0.42, 40]} />
            <meshStandardMaterial color="#A855F7" metalness={0.8} roughness={0.32} />
          </mesh>
          {[-0.2, -0.05, 0.1].map((x, i) => (
            <mesh key={i} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.74, 0.04, 10, 32]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.92} roughness={0.18} />
            </mesh>
          ))}
        </>
      )}

      {/* Bore (omitted on Blind Flange!) */}
      {!isBlind && (
        <mesh position={[typeIndex === 0 ? -0.45 : -0.22, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[typeIndex === 2 ? 0.52 : 0.72, typeIndex === 2 ? 0.52 : 0.72, typeIndex === 0 ? 1.55 : 1.05, 32]} />
          <meshStandardMaterial color="#050811" roughness={0.95} />
        </mesh>
      )}

      {/* Blind Flange solid center highlight */}
      {isBlind && (
        <mesh position={[0.29, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.85, 0.85, 0.04, 36]} />
          <meshStandardMaterial color="#F97316" metalness={0.75} roughness={0.3} />
        </mesh>
      )}

      {/* 8 Bolt Holes */}
      {boltAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <mesh key={deg} position={[0, Math.cos(rad) * 1.46, Math.sin(rad) * 1.46]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.13, 0.13, 0.48, 16]} />
            <meshStandardMaterial color="#0A0F1A" roughness={0.85} />
          </mesh>
        );
      })}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Chapter 2: 3 Flange Face Types (RF, FF, RTJ Groove)                       */
/* -------------------------------------------------------------------------- */
export const FlangeFaceShowcase3D: React.FC<{
  faceIndex: number; // 0=RF, 1=FF, 2=RTJ
}> = ({ faceIndex }) => {
  const boltAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <group>
      {/* Base Flange Disc */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.75, 1.75, 0.46, 48]} />
        <meshStandardMaterial color="#8FA3B8" metalness={0.86} roughness={0.28} />
      </mesh>
      <mesh position={[-0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.92, 1.22, 0.85, 40]} />
        <meshStandardMaterial color="#64748B" metalness={0.84} roughness={0.32} />
      </mesh>

      {/* RF: Raised Face Step */}
      {faceIndex === 0 && (
        <mesh position={[0.31, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[1.22, 1.22, 0.18, 48]} />
          <meshStandardMaterial color="#38BDF8" metalness={0.85} roughness={0.22} emissive="#0284C7" emissiveIntensity={0.35} />
        </mesh>
      )}

      {/* FF: Full Flat Face Highlight */}
      {faceIndex === 1 && (
        <mesh position={[0.24, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[1.74, 1.74, 0.04, 48]} />
          <meshStandardMaterial color="#10B981" metalness={0.82} roughness={0.25} emissive="#059669" emissiveIntensity={0.35} />
        </mesh>
      )}

      {/* RTJ: Raised Ring Face + Metallic Ring Joint Groove */}
      {faceIndex === 2 && (
        <>
          <mesh position={[0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[1.26, 1.26, 0.16, 48]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0.39, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[1.0, 0.085, 16, 48]} />
            <meshStandardMaterial color="#F97316" metalness={0.92} roughness={0.18} emissive="#EA580C" emissiveIntensity={0.6} />
          </mesh>
        </>
      )}

      {/* Bore */}
      <mesh position={[-0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.72, 0.72, 1.9, 32]} />
        <meshStandardMaterial color="#050811" roughness={0.95} />
      </mesh>

      {boltAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <mesh key={deg} position={[0, Math.cos(rad) * 1.48, Math.sin(rad) * 1.48]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.125, 0.125, 0.52, 16]} />
            <meshStandardMaterial color="#0A0F1A" roughness={0.85} />
          </mesh>
        );
      })}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Chapter 3: Rotational Two-Hole Alignment (<= 3 mm)                        */
/* -------------------------------------------------------------------------- */
export const TwoHoleAlignment3D: React.FC<{ alignProgress: number }> = ({ alignProgress }) => {
  // Misaligned by ~14 deg then smoothly rotates to 0 deg aligned
  const rotX = (1 - alignProgress) * 0.24;
  const aligned = alignProgress > 0.92;

  return (
    <group>
      <WeldNeckFlange3D side="left" position={[-0.22, 0, 0]} />
      <WeldNeckFlange3D
        side="right"
        position={[0.22, 0, 0]}
        rotation={[rotX, 0, 0]}
        steelColor={aligned ? '#34D399' : '#7CC4FA'}
        highlight={aligned}
        highlightColor="#10B981"
      />
      {/* Highlight rod through top bolt hole */}
      <mesh position={[0, 1.44, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.075, 0.075, 1.6, 16]} />
        <meshStandardMaterial
          color={aligned ? '#10B981' : '#EF4444'}
          emissive={aligned ? '#10B981' : '#EF4444'}
          emissiveIntensity={1.1}
        />
      </mesh>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Chapter 3: Excessive Spacing / Flange Gap (<= 3 mm)                       */
/* -------------------------------------------------------------------------- */
export const ExcessiveGap3D: React.FC<{ closeProgress: number }> = ({ closeProgress }) => {
  const halfGap = 0.65 - closeProgress * 0.54; // starts wide (1.3u), closes to proper seating (~0.22u)
  const ok = closeProgress > 0.85;

  return (
    <group>
      <WeldNeckFlange3D side="left" position={[-halfGap, 0, 0]} />
      <WeldNeckFlange3D
        side="right"
        position={[halfGap, 0, 0]}
        steelColor={ok ? '#34D399' : '#7CC4FA'}
      />
      <SpiralWoundGasket3D highlight={ok} />
      {/* Gap width bar at top */}
      <mesh position={[0, 1.9, 0]}>
        <boxGeometry args={[halfGap * 2, 0.1, 0.14]} />
        <meshStandardMaterial
          color={ok ? '#10B981' : '#EF4444'}
          emissive={ok ? '#10B981' : '#EF4444'}
          emissiveIntensity={1.1}
        />
      </mesh>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Chapter 4: Flange Surface Condition (Clean vs Pitted/Scratched)           */
/* -------------------------------------------------------------------------- */
export const SurfaceCondition3D: React.FC<{ showDamage: boolean }> = ({ showDamage }) => {
  return (
    <group>
      <WeldNeckFlange3D side="left" position={[0, 0, 0]} />
      {showDamage && (
        /* Radial scratch & pit markers across the Raised Face seating surface */
        <>
          <mesh position={[0.08, 0.96, 0.12]} rotation={[0.4, 0, 0]}>
            <boxGeometry args={[0.04, 0.42, 0.05]} />
            <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={1.2} />
          </mesh>
          <mesh position={[0.08, -0.82, 0.45]}>
            <sphereGeometry args={[0.1, 14, 14]} />
            <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={1.2} />
          </mesh>
          <mesh position={[0.08, 0.35, -0.92]}>
            <sphereGeometry args={[0.08, 14, 14]} />
            <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={1.1} />
          </mesh>
        </>
      )}
    </group>
  );
};
