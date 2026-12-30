import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/** Nền lưới công nghệ chuyển động nhẹ (thay cho ảnh zoom Ken Burns) */
export const TechGridBg: React.FC<{ accent?: string }> = ({ accent = "#38bdf8" }) => {
  const frame = useCurrentFrame();
  const offset = (frame * 1.2) % 60;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#060b19",
        overflow: "hidden",
      }}
    >
      {/* Moving subtle grid */}
      <svg width="1080" height="1920" style={{ opacity: 0.16 }}>
        <defs>
          <pattern
            id="grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(0, ${offset})`}
          >
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke={accent} strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#grid)" />
      </svg>

      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 120,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}26 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />
    </div>
  );
};

/** Xe điện SVG Vector với bánh xe quay & đèn LED phát sáng */
export const AnimatedEvCar: React.FC<{ scale?: number; driving?: boolean }> = ({
  scale = 1,
  driving = true,
}) => {
  const frame = useCurrentFrame();
  const wheelRot = driving ? (frame * 12) % 360 : 0;
  const suspension = driving ? Math.sin(frame * 0.45) * 2.5 : 0;
  const glow = 0.6 + 0.4 * Math.sin(frame * 0.25);

  return (
    <svg
      width={460 * scale}
      height={210 * scale}
      viewBox="0 0 460 210"
      style={{ overflow: "visible" }}
    >
      {/* Ground shadow */}
      <ellipse cx="230" cy="182" rx="185" ry="12" fill="rgba(0,0,0,0.55)" />

      <g transform={`translate(0, ${suspension})`}>
        {/* Headlight beam */}
        <polygon
          points="415,112 490,95 490,140 415,126"
          fill={`rgba(56, 189, 248, ${0.28 * glow})`}
        />

        {/* Car body */}
        <path
          d="M 55 135 L 48 110 Q 52 88 85 82 L 145 48 Q 190 32 265 36 L 348 76 Q 405 84 420 108 L 418 138 Q 415 148 395 148 L 72 148 Q 56 148 55 135 Z"
          fill="#1e293b"
          stroke="#38bdf8"
          strokeWidth="4"
        />

        {/* Windows */}
        <path
          d="M 148 54 Q 190 42 258 45 L 328 78 L 130 78 Z"
          fill="#0f172a"
          stroke="#64748b"
          strokeWidth="2.5"
        />
        <line x1="230" y1="45" x2="230" y2="78" stroke="#475569" strokeWidth="3" />

        {/* LED headlight */}
        <rect x="402" y="106" width="16" height="10" rx="4" fill="#38bdf8" />
        {/* Tail light */}
        <rect x="48" y="104" width="12" height="12" rx="3" fill="#ef4444" />

        {/* Lightning EV badge on door */}
        <path
          d="M 235 96 L 222 114 L 233 114 L 227 132 L 244 110 L 233 110 Z"
          fill="#4ade80"
        />
      </g>

      {/* Front & Rear Wheels */}
      {[122, 342].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 148)`}>
          <circle r="32" fill="#090d16" stroke="#94a3b8" strokeWidth="5" />
          <circle r="18" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
          <g transform={`rotate(${wheelRot})`}>
            <line x1="-16" y1="0" x2="16" y2="0" stroke="#38bdf8" strokeWidth="3" />
            <line x1="0" y1="-16" x2="0" y2="16" stroke="#38bdf8" strokeWidth="3" />
          </g>
          <circle r="5" fill="#f8fafc" />
        </g>
      ))}
    </svg>
  );
};

/** Khối pin + Cell pin + Mạch BMS có dòng điện chạy */
export const AnimatedBatteryPack: React.FC<{
  mode: "unbalanced" | "balanced";
  scale?: number;
}> = ({ mode, scale = 1 }) => {
  const frame = useCurrentFrame();
  const dashOffset = -(frame * 3) % 24;

  const cellHeights =
    mode === "unbalanced"
      ? [0.85, 0.55, 0.92, 0.42, 0.78, 0.6]
      : [0.95, 0.95, 0.95, 0.95, 0.95, 0.95];

  return (
    <svg width={440 * scale} height={240 * scale} viewBox="0 0 440 240" style={{ overflow: "visible" }}>
      {/* BMS Chip */}
      <rect x="155" y="10" width="130" height="46" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
      <text x="220" y="40" textAnchor="middle" fill="#38bdf8" fontSize="22" fontWeight="900">
        BMS CHIP
      </text>

      {/* Animated wire connecting BMS to Battery Pack */}
      <path
        d="M 220 56 L 220 92"
        stroke={mode === "unbalanced" ? "#fbbf24" : "#4ade80"}
        strokeWidth="5"
        strokeDasharray="8 6"
        strokeDashoffset={dashOffset}
      />

      {/* Battery Housing */}
      <rect x="30" y="92" width="380" height="130" rx="22" fill="#0f172a" stroke="#64748b" strokeWidth="4" />

      {/* 6 Battery Cells */}
      {cellHeights.map((h, i) => {
        const x = 52 + i * 58;
        const barH = 86 * h;
        const y = 198 - barH;
        const isLow = mode === "unbalanced" && h < 0.65;
        const color = isLow ? "#f87171" : "#4ade80";

        return (
          <g key={i}>
            <rect x={x} y="112" width="44" height="86" rx="8" fill="#1e293b" />
            <rect x={x + 4} y={y} width="36" height={barH - 4} rx="6" fill={color} />
          </g>
        );
      })}
    </svg>
  );
};

/** Đồng hồ vòng cung SVG báo số km */
export const AnimatedGauge: React.FC<{
  value: number;
  max?: number;
  color?: string;
  label?: string;
}> = ({ value, max = 500, color = "#38bdf8", label = "KM / 100%" }) => {
  const pct = Math.min(1, Math.max(0, value / max));
  const radius = 82;
  const circ = Math.PI * radius; // semicircle
  const dash = circ * pct;

  return (
    <svg width="240" height="150" viewBox="0 0 240 150" style={{ overflow: "visible" }}>
      <path
        d="M 38 120 A 82 82 0 0 1 202 120"
        fill="none"
        stroke="#1e293b"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M 38 120 A 82 82 0 0 1 202 120"
        fill="none"
        stroke={color}
        strokeWidth="18"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circ}`}
      />
      <text x="120" y="106" textAnchor="middle" fill="#ffffff" fontSize="42" fontWeight="900">
        {Math.round(value)}
      </text>
      <text x="120" y="136" textAnchor="middle" fill="#94a3b8" fontSize="16" fontWeight="700">
        {label}
      </text>
    </svg>
  );
};

/** Dải chừa sẵn cho Phụ đề (Subtitle Track) - luôn nằm ở y: 1260..1420, trên vùng 460px đáy */
export const SubtitleTrack: React.FC<{ text: string; highlight?: string }> = ({
  text,
  highlight,
}) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 6], [0.92, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        right: 145,
        bottom: 470, // Nằm ngay trên vùng 460px bị caption TikTok/Shorts che
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 30,
        transform: `scale(${pop})`,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(2, 6, 23, 0.84)",
          border: "2px solid rgba(56, 189, 248, 0.45)",
          borderRadius: 18,
          padding: "14px 24px",
          textAlign: "center",
          color: "#ffffff",
          fontSize: 34,
          fontWeight: 900,
          lineHeight: 1.3,
          textShadow: "0 3px 10px rgba(0,0,0,0.9)",
        }}
      >
        {highlight ? (
          <>
            {text.split(highlight)[0]}
            <span style={{ color: "#facc15" }}>{highlight}</span>
            {text.split(highlight)[1]}
          </>
        ) : (
          text
        )}
      </div>
    </div>
  );
};
