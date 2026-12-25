import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface EngineerAvatarProps {
  gesturing?: boolean;
  scale?: number;
}

export const EngineerAvatar: React.FC<EngineerAvatarProps> = ({
  gesturing = true,
  scale = 1,
}) => {
  const frame = useCurrentFrame();

  // Gentle breathing motion
  const breatheY = Math.sin(frame / 18) * 2.5;
  // Subtle gesturing arm motion
  const armRotate = gesturing ? Math.sin(frame / 14) * 5 - 3 : 0;
  // Periodic eye blink every ~3.5s (105 frames)
  const blinkCycle = frame % 105;
  const eyeScaleY =
    blinkCycle >= 98 && blinkCycle <= 102
      ? interpolate(blinkCycle, [98, 100, 102], [1, 0.1, 1])
      : 1;

  return (
    <div
      style={{
        transform: `scale(${scale}) translateY(${breatheY}px)`,
        transformOrigin: 'bottom center',
        filter: 'drop-shadow(0 18px 28px rgba(15, 23, 42, 0.14))',
      }}
    >
      <svg width="310" height="400" viewBox="0 0 310 400" fill="none">
        {/* Soft circular backdrop badge behind engineer */}
        <circle cx="145" cy="220" r="132" fill="#E0F2FE" opacity="0.65" />
        <circle
          cx="145"
          cy="220"
          r="132"
          stroke="#BAE6FD"
          strokeWidth="2"
          strokeDasharray="6 6"
        />

        {/* Back hair */}
        <path
          d="M98 110 C82 140 82 185 92 210 L195 210 C204 185 202 140 188 110 Z"
          fill="#1E293B"
        />

        {/* Torso / Navy work shirt */}
        <path
          d="M78 238 C78 205 104 192 145 192 C186 192 212 205 212 238 L224 385 L66 385 Z"
          fill="#1E3A5F"
        />

        {/* Collar */}
        <path d="M124 192 L145 218 L166 192 Z" fill="#FFFFFF" opacity="0.95" />
        <path d="M124 192 L138 220 L145 210 Z" fill="#0F172A" opacity="0.2" />

        {/* Safety Orange High-Vis Vest */}
        <path
          d="M92 204 L126 204 L138 258 L138 385 L72 385 L80 240 Z"
          fill="#F97316"
        />
        <path
          d="M198 204 L164 204 L152 258 L152 385 L218 385 L210 240 Z"
          fill="#F97316"
        />
        {/* Vest zipper line */}
        <line x1="145" y1="258" x2="145" y2="385" stroke="#EA580C" strokeWidth="3" />

        {/* Silver reflective stripes on vest */}
        <rect x="75" y="292" width="63" height="16" rx="2" fill="#E2E8F0" />
        <rect x="75" y="296" width="63" height="8" fill="#F8FAFC" />
        <rect x="152" y="292" width="63" height="16" rx="2" fill="#E2E8F0" />
        <rect x="152" y="296" width="63" height="8" fill="#F8FAFC" />

        <rect x="73" y="330" width="65" height="14" rx="2" fill="#E2E8F0" />
        <rect x="152" y="330" width="65" height="14" rx="2" fill="#E2E8F0" />

        {/* Vertical shoulder reflective stripes */}
        <path d="M104 204 L118 204 L122 292 L108 292 Z" fill="#E2E8F0" opacity="0.9" />
        <path d="M186 204 L172 204 L168 292 L182 292 Z" fill="#E2E8F0" opacity="0.9" />

        {/* ID Badge on chest */}
        <rect x="164" y="242" width="28" height="36" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="169" y="248" width="18" height="12" rx="2" fill="#38BDF8" />
        <line x1="169" y1="266" x2="187" y2="266" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="169" y1="272" x2="182" y2="272" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />

        {/* Left arm holding clipboard/tablet */}
        <path
          d="M84 226 C56 245 50 288 66 322 L106 318 L102 278 Z"
          fill="#1E3A5F"
        />
        {/* Sleek engineering tablet */}
        <g transform="translate(44, 278) rotate(-8)">
          <rect x="0" y="0" width="64" height="82" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <rect x="6" y="8" width="52" height="66" rx="4" fill="#1E293B" />
          <rect x="12" y="16" width="38" height="6" rx="2" fill="#38BDF8" />
          <rect x="12" y="28" width="40" height="4" rx="2" fill="#64748B" />
          <rect x="12" y="38" width="32" height="4" rx="2" fill="#64748B" />
          <rect x="12" y="50" width="24" height="16" rx="3" fill="#10B981" opacity="0.85" />
        </g>
        {/* Left hand */}
        <ellipse cx="98" cy="316" rx="13" ry="11" fill="#F1C2A0" />

        {/* Right gesturing arm (animated) */}
        <g
          style={{
            transform: `rotate(${armRotate}deg)`,
            transformOrigin: '204px 235px',
          }}
        >
          <path
            d="M202 224 C232 232 252 246 276 232 L284 252 C254 274 222 268 198 256 Z"
            fill="#1E3A5F"
          />
          {/* Right hand gesturing toward slide */}
          <ellipse cx="284" cy="239" rx="14" ry="10" transform="rotate(-15 284 239)" fill="#F1C2A0" />
          <path
            d="M289 233 L303 227 C306 226 308 230 305 232 L292 239 Z"
            fill="#F1C2A0"
          />
        </g>

        {/* Neck */}
        <rect x="131" y="168" width="28" height="30" rx="10" fill="#E8B490" />

        {/* Head */}
        <ellipse cx="145" cy="128" rx="44" ry="50" fill="#F6CBB0" />
        {/* Ears */}
        <ellipse cx="101" cy="132" rx="7" ry="11" fill="#E8B490" />
        <ellipse cx="189" cy="132" rx="7" ry="11" fill="#E8B490" />

        {/* Bangs / front hair */}
        <path
          d="M101 116 C106 88 135 80 165 86 C182 90 190 104 189 118 C176 106 160 100 140 102 C122 104 110 110 101 116 Z"
          fill="#1E293B"
        />

        {/* Eyebrows */}
        <path d="M120 115 Q129 111 137 115" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M153 115 Q162 111 170 115" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />

        {/* Eyes (with blink animation) */}
        <g style={{ transform: `scaleY(${eyeScaleY})`, transformOrigin: '145px 128px' }}>
          <ellipse cx="129" cy="128" rx="4.5" ry="5.5" fill="#0F172A" />
          <circle cx="130.5" cy="126.5" r="1.5" fill="#FFFFFF" />
          <ellipse cx="161" cy="128" rx="4.5" ry="5.5" fill="#0F172A" />
          <circle cx="162.5" cy="126.5" r="1.5" fill="#FFFFFF" />
        </g>

        {/* Safety glasses (clear-amber industrial tint) */}
        <rect
          x="113"
          y="118"
          width="28"
          height="19"
          rx="6"
          fill="#FEF08A"
          fillOpacity="0.28"
          stroke="#F59E0B"
          strokeWidth="2.2"
        />
        <rect
          x="149"
          y="118"
          width="28"
          height="19"
          rx="6"
          fill="#FEF08A"
          fillOpacity="0.28"
          stroke="#F59E0B"
          strokeWidth="2.2"
        />
        <line x1="141" y1="126" x2="149" y2="126" stroke="#F59E0B" strokeWidth="2.2" />
        <line x1="103" y1="125" x2="113" y2="126" stroke="#F59E0B" strokeWidth="2" />
        <line x1="177" y1="126" x2="187" y2="125" stroke="#F59E0B" strokeWidth="2" />

        {/* Nose & Warm Smile */}
        <path d="M145 132 L147 141 L143 142" stroke="#D99B78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M133 151 Q145 161 157 151"
          stroke="#9A3412"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Soft cheeks */}
        <ellipse cx="118" cy="143" rx="6" ry="3.5" fill="#FB7185" opacity="0.25" />
        <ellipse cx="172" cy="143" rx="6" ry="3.5" fill="#FB7185" opacity="0.25" />

        {/* White Industrial Safety Hard Hat */}
        <path
          d="M95 104 C96 64 118 46 145 46 C172 46 194 64 195 104 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        {/* Top ridge of hard hat */}
        <path
          d="M135 47 C138 42 152 42 155 47 L158 96 L132 96 Z"
          fill="#F1F5F9"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        {/* Safety stripe on hard hat */}
        <path
          d="M99 94 Q145 86 191 94 L193 102 Q145 94 97 102 Z"
          fill="#F97316"
        />
        {/* Hard hat brim */}
        <path
          d="M84 103 Q145 93 206 103 C210 104 210 110 204 111 Q145 102 86 111 C80 110 80 104 84 103 Z"
          fill="#F8FAFC"
          stroke="#94A3B8"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
};
