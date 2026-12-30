import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

export const KenBurnsBg: React.FC<{
  src: string;
  duration: number;
  startScale?: number;
  endScale?: number;
  overlayOpacity?: number;
}> = ({ src, duration, startScale = 1.0, endScale = 1.12, overlayOpacity = 0.45 }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, duration], [startScale, endScale], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0, duration], [0, -25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translateY(${translateY}px)`,
        }}
      />
      {/* Top & bottom cinematic vignette so text pops while center visual shines */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(2,6,23,0.88) 0%, rgba(2,6,23,${overlayOpacity * 0.4}) 38%, rgba(2,6,23,${overlayOpacity * 0.55}) 62%, rgba(2,6,23,0.94) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
