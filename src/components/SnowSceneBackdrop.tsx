import { useMemo } from 'react';
import { motion } from 'framer-motion';

function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 19.31 + salt * 73.17) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Painterly winter twilight forest backdrop inspired by the user's cozy snow scene,
 * feathered seamlessly on all edges into the #F7F6F2 paper canvas.
 */
export function SnowSceneBackdrop() {
  const snowFlakes = useMemo(
    () =>
      Array.from({ length: 24 }).map((_, i) => ({
        id: i,
        leftPct: seeded(i, 1) * 92 + 4,
        size: 2 + seeded(i, 2) * 2.8,
        duration: 3.4 + seeded(i, 3) * 2.8,
        delay: seeded(i, 4) * 3.0,
        drift: (seeded(i, 5) - 0.5) * 20,
        opacity: 0.45 + seeded(i, 6) * 0.4,
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 18%, black 88%, transparent 100%)',
        maskComposite: 'intersect',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
      }}
    >
      {/* Vertical soft top/bottom paper blend */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 86%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 20%, black 86%, transparent 100%)',
        }}
      >
        {/* Main Painterly Winter Twilight Scene SVG */}
        <svg
          viewBox="0 0 1200 170"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          <defs>
            <linearGradient id="twilightSky" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D3DDF6" />
              <stop offset="48%" stopColor="#EBDEE8" />
              <stop offset="100%" stopColor="#F8E4CE" />
            </linearGradient>

            <radialGradient id="sunsetGlow" cx="62%" cy="46%" r="42%">
              <stop offset="0%" stopColor="#FDE1BD" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#F3CEC2" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#D3DDF6" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="lanternHalo" cx="25%" cy="68%" r="17%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.92" />
              <stop offset="42%" stopColor="#F59E0B" stopOpacity="0.36" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="snowBack" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#CFDDF4" />
              <stop offset="50%" stopColor="#E6DCF0" />
              <stop offset="100%" stopColor="#F6E5D4" />
            </linearGradient>

            <linearGradient id="snowMid" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E8EFFB" />
              <stop offset="28%" stopColor="#FDF2DD" />
              <stop offset="68%" stopColor="#F8FAFE" />
              <stop offset="100%" stopColor="#EFEBF8" />
            </linearGradient>

            <linearGradient id="snowFront" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#F7F6F2" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F7F6F2" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Sky Base + Sunset Wash */}
          <rect width="1200" height="170" fill="url(#twilightSky)" />
          <rect width="1200" height="170" fill="url(#sunsetGlow)" />

          {/* Far Misty Pine Silhouettes */}
          <g fill="#9DAEE0" opacity="0.65">
            <path d="M40 120 L70 34 L100 120 Z" />
            <path d="M110 120 L145 20 L180 120 Z" />
            <path d="M320 120 L350 42 L380 120 Z" />
            <path d="M460 120 L488 48 L516 120 Z" />
            <path d="M740 120 L772 30 L804 120 Z" />
            <path d="M840 120 L868 45 L896 120 Z" />
            <path d="M1010 120 L1045 26 L1080 120 Z" />
            <path d="M1110 120 L1142 38 L1174 120 Z" />
          </g>

          {/* Midground Deep Indigo Trees & Snowy Trunks */}
          <g fill="#42548A" opacity="0.88">
            {/* Left tree cluster */}
            <rect x="64" y="18" width="16" height="106" rx="3" />
            <path d="M22 96 L72 28 L122 96 Z" />
            <path d="M148 110 L176 42 L204 110 Z" />
            {/* Bare winter twigs left */}
            <path
              d="M196 118 Q192 86 184 62 M192 90 Q208 78 218 68 M188 78 Q176 66 168 58"
              fill="none"
              stroke="#53669E"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Mid-right tree trunks */}
            <rect x="424" y="8" width="22" height="114" rx="4" />
            <rect x="678" y="14" width="14" height="108" rx="3" />
            <path d="M892 114 L926 30 L960 114 Z" />
            <rect x="978" y="10" width="24" height="112" rx="4" />
            <path d="M1068 112 L1106 34 L1144 112 Z" />
          </g>

          {/* Soft White Snow Caps on Pine Branches */}
          <g fill="#FFFFFF" opacity="0.72">
            <path d="M46 62 Q72 48 98 62 Q72 56 46 62 Z" />
            <path d="M158 76 Q176 66 194 76 Q176 70 158 76 Z" />
            <path d="M904 72 Q926 58 948 72 Q926 66 904 72 Z" />
            <path d="M1082 70 Q1106 56 1130 70 Q1106 64 1082 70 Z" />
          </g>

          {/* Rolling Back & Mid Snow Hills */}
          <path
            d="M0 112 Q180 96 360 110 T740 104 T1020 112 T1200 104 L1200 170 L0 170 Z"
            fill="url(#snowBack)"
          />
          <path
            d="M0 124 Q200 108 420 122 T840 116 T1200 122 L1200 170 L0 170 Z"
            fill="url(#snowMid)"
          />

          {/* Cozy Lantern Glow Pool on Left Snow */}
          <rect width="1200" height="170" fill="url(#lanternHalo)" />

          {/* Glowing Warm Amber Wooden Lantern (Left Side) */}
          <g transform="translate(278, 86)">
            {/* Snow mound base */}
            <ellipse cx="22" cy="40" rx="28" ry="6" fill="#FDE6BA" opacity="0.85" />
            {/* Lantern roof */}
            <path d="M4 10 L22 0 L40 10 L36 13 L8 13 Z" fill="#4A2E23" />
            <circle cx="22" cy="-2" r="2.5" fill="#4A2E23" />
            {/* Lantern body & warm glowing glass */}
            <rect x="9" y="13" width="26" height="24" rx="2" fill="#F59E0B" />
            <rect x="13" y="16" width="18" height="18" rx="1.5" fill="#FEF08A" />
            {/* Wooden mullions */}
            <path d="M9 13 V37 M35 13 V37 M22 13 V37 M9 37 H35" stroke="#4A2E23" strokeWidth="2.4" />
            <rect x="6" y="36" width="32" height="4" rx="1.5" fill="#3B231A" />
          </g>

          {/* Front Seamless Snow Path Blending Into #F7F6F2 Paper */}
          <path
            d="M0 134 Q220 124 460 132 T920 128 T1200 133 L1200 170 L0 170 Z"
            fill="url(#snowFront)"
          />
        </svg>
      </div>

      {/* Subtle Breathing Lantern Flicker Overlay */}
      <motion.div
        animate={{ opacity: [0.35, 0.65, 0.35] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
        className="absolute left-[18%] bottom-[16%] w-36 h-20 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(252,211,77,0.38) 0%, rgba(245,158,11,0.12) 45%, transparent 72%)',
        }}
      />

      {/* Gentle Snowflakes Falling Softly Through the Twilight Woods */}
      {snowFlakes.map((f) => (
        <motion.span
          key={f.id}
          initial={{ y: 8, x: 0, opacity: 0 }}
          animate={{
            y: 125,
            x: [0, f.drift, -f.drift * 0.4],
            opacity: [0, f.opacity, f.opacity, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: f.duration,
            delay: f.delay,
            ease: 'linear',
          }}
          style={{
            left: `${f.leftPct}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
          }}
          className="absolute top-0 rounded-full bg-white shadow-[0_0_5px_rgba(255,255,255,0.85)]"
        />
      ))}
    </div>
  );
}
