import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export type StickmanPose =
  | "panicked"
  | "slap"
  | "pointing"
  | "lazy"
  | "happy";

export const Stickman: React.FC<{
  pose: StickmanPose;
  scale?: number;
  color?: string;
}> = ({ pose, scale = 1, color = "#f8fafc" }) => {
  const frame = useCurrentFrame();

  // Subtle idle bounce
  const bounce = Math.sin(frame * 0.35) * (pose === "panicked" ? 7 : 4);
  const fastShake = pose === "panicked" ? Math.sin(frame * 1.1) * 4 : 0;

  // Arm angles depending on pose
  let leftArm = "M 100 115 Q 65 135 55 165";
  let rightArm = "M 100 115 Q 135 135 145 165";
  let mouth = "M 90 78 Q 100 84 110 78";
  let eyeStyle: "normal" | "wide" | "happy" | "sleepy" = "normal";

  if (pose === "panicked") {
    const wave = Math.sin(frame * 0.8) * 6;
    leftArm = `M 100 115 Q 62 95 ${72 + wave} 55`;
    rightArm = `M 100 115 Q 138 95 ${128 - wave} 55`;
    mouth = "M 92 80 A 8 10 0 1 0 108 80 A 8 10 0 1 0 92 80";
    eyeStyle = "wide";
  } else if (pose === "slap") {
    const swing = interpolate(frame % 45, [0, 15, 30], [-20, 65, 20], {
      extrapolateRight: "clamp",
    });
    leftArm = "M 100 115 Q 70 135 65 170";
    rightArm = `M 100 115 Q ${140 + swing * 0.4} ${105 - swing * 0.5} ${165 + swing * 0.3} ${85 - swing * 0.6}`;
    mouth = "M 88 76 Q 100 88 112 76";
    eyeStyle = "happy";
  } else if (pose === "pointing") {
    const pointBob = Math.sin(frame * 0.4) * 5;
    leftArm = "M 100 115 Q 72 140 75 172";
    rightArm = `M 100 115 Q 145 100 ${178} ${78 + pointBob}`;
    mouth = "M 90 76 Q 100 86 110 76";
  } else if (pose === "lazy") {
    leftArm = "M 100 115 Q 70 140 60 175";
    rightArm = "M 100 115 Q 130 140 140 175";
    mouth = "M 92 80 L 108 80";
    eyeStyle = "sleepy";
  } else if (pose === "happy") {
    const cheer = Math.sin(frame * 0.5) * 10;
    leftArm = `M 100 115 Q 65 85 ${55} ${58 + cheer}`;
    rightArm = `M 100 115 Q 135 85 ${145} ${58 - cheer}`;
    mouth = "M 86 74 Q 100 92 114 74";
    eyeStyle = "happy";
  }

  return (
    <svg
      width={220 * scale}
      height={260 * scale}
      viewBox="0 0 200 240"
      style={{
        overflow: "visible",
        transform: `translate(${fastShake}px, ${bounce}px)`,
      }}
    >
      {/* Head */}
      <circle
        cx="100"
        cy="62"
        r="32"
        fill="#0f172a"
        stroke={color}
        strokeWidth="7"
      />

      {/* Eyes */}
      {eyeStyle === "wide" && (
        <>
          <circle cx="88" cy="56" r="5" fill={color} />
          <circle cx="112" cy="56" r="5" fill={color} />
        </>
      )}
      {eyeStyle === "normal" && (
        <>
          <circle cx="89" cy="57" r="3.5" fill={color} />
          <circle cx="111" cy="57" r="3.5" fill={color} />
        </>
      )}
      {eyeStyle === "happy" && (
        <>
          <path d="M 83 58 Q 89 51 95 58" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 105 58 Q 111 51 117 58" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )}
      {eyeStyle === "sleepy" && (
        <>
          <line x1="83" y1="58" x2="95" y2="58" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <line x1="105" y1="58" x2="117" y2="58" stroke={color} strokeWidth="4" strokeLinecap="round" />
        </>
      )}

      {/* Mouth */}
      <path d={mouth} stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Body */}
      <line x1="100" y1="94" x2="100" y2="168" stroke={color} strokeWidth="7" strokeLinecap="round" />

      {/* Arms */}
      <path d={leftArm} stroke={color} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d={rightArm} stroke={color} strokeWidth="7" fill="none" strokeLinecap="round" />

      {/* Legs */}
      <path d="M 100 168 L 76 222" stroke={color} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M 100 168 L 124 222" stroke={color} strokeWidth="7" fill="none" strokeLinecap="round" />

      {/* Comic Emotion FX */}
      {pose === "panicked" && (
        <text
          x="142"
          y="36"
          fill="#f87171"
          fontSize="38"
          fontWeight="900"
          style={{ transform: `rotate(${Math.sin(frame * 0.6) * 8}deg)` }}
        >
          ?!
        </text>
      )}
      {pose === "lazy" && (
        <text
          x="138"
          y={38 - ((frame * 0.8) % 24)}
          fill="#38bdf8"
          fontSize="28"
          fontWeight="800"
          opacity={1 - ((frame * 0.8) % 24) / 24}
        >
          Zzz
        </text>
      )}
    </svg>
  );
};
