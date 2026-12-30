import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Stickman } from "./components/Stickman";
import {
  AnimatedBatteryPack,
  AnimatedEvCar,
  AnimatedGauge,
  SubtitleTrack,
  TechGridBg,
} from "./components/EvVectors";
import { SceneConfig, VideoScript } from "./types/script";

const STAGE_STYLE: React.CSSProperties = {
  paddingTop: 260,
  paddingBottom: 630,
  paddingLeft: 56,
  paddingRight: 145,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const SceneRenderer: React.FC<{ scene: SceneConfig; frames: number }> = ({
  scene,
  frames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = scene.accent || "#38bdf8";

  return (
    <AbsoluteFill>
      <TechGridBg accent={accent} />

      {/* Phát audio riêng của từng cảnh nếu có */}
      {scene.audioFile && (
        <Audio src={staticFile(scene.audioFile.replace(/^\/+/, ""))} />
      )}

      <AbsoluteFill style={STAGE_STYLE}>
        {scene.type === "hook" && (() => {
          const pop = spring({ frame, fps, config: { damping: 11, stiffness: 170 } });
          const km = interpolate(
            frame,
            [15, Math.max(30, frames * 0.6)],
            [scene.gaugeStart ?? 485, scene.gaugeEnd ?? 452],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          return (
            <>
              <div style={{ transform: `scale(${pop})`, transformOrigin: "left center" }}>
                <div style={{ color: accent, fontSize: 28, fontWeight: 900, letterSpacing: 1.5, marginBottom: 10 }}>
                  {scene.tag}
                </div>
                <div style={{ color: "#fff", fontSize: 54, fontWeight: 900, lineHeight: 1.15 }}>
                  {scene.headline}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                  <Stickman pose="panicked" scale={0.95} />
                  <AnimatedGauge value={km} max={500} color={accent} label={scene.gaugeLabel || "BÁO 100% PIN"} />
                </div>
                <AnimatedEvCar scale={0.9} driving={true} />
              </div>
            </>
          );
        })()}

        {scene.type === "specs" && (() => {
          const flyX = interpolate(frame, [15, 45], [0, 950], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const flyRot = interpolate(frame, [15, 45], [0, 35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const specPop = spring({ frame: frame - 30, fps, config: { damping: 12, stiffness: 150 } });
          return (
            <>
              {scene.mythText && (
                <div
                  style={{
                    backgroundColor: "#7f1d1d",
                    border: "4px solid #ef4444",
                    borderRadius: 20,
                    padding: "18px 26px",
                    color: "#fecaca",
                    fontSize: 44,
                    fontWeight: 900,
                    textAlign: "center",
                    transform: `translateX(${flyX}px) rotate(${flyRot}deg)`,
                  }}
                >
                  {scene.mythText}
                </div>
              )}
              <div style={{ transform: `scale(${specPop})` }}>
                <div style={{ color: "#4ade80", fontSize: 28, fontWeight: 900, marginBottom: 12 }}>
                  {scene.tag}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {(scene.specLines || []).map((line) => (
                    <div
                      key={line.text}
                      style={{
                        backgroundColor: "rgba(15,23,42,0.88)",
                        borderLeft: `6px solid ${line.color || "#38bdf8"}`,
                        borderRadius: 16,
                        padding: "16px 22px",
                        color: "#fff",
                        fontSize: 29,
                        fontWeight: 800,
                      }}
                    >
                      {line.text}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Stickman pose="slap" scale={0.95} color="#4ade80" />
              </div>
            </>
          );
        })()}

        {scene.type === "chart" && (() => {
          const bars = scene.bars || [];
          const maxVal = Math.max(...bars.map((b) => b.value), 1);
          const minBase = Math.min(...bars.map((b) => b.value), 0) * 0.72;
          return (
            <>
              <div>
                <div style={{ color: accent, fontSize: 28, fontWeight: 800, marginBottom: 8 }}>{scene.tag}</div>
                <div style={{ color: "#fff", fontSize: 48, fontWeight: 900, lineHeight: 1.15 }}>{scene.headline}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {bars.map((r, i) => {
                  const p = interpolate(frame, [i * 20, i * 20 + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                  const widthPct = ((r.value - minBase) / (maxVal - minBase || 1)) * 100 * p;
                  const barColor = r.color || "#38bdf8";
                  return (
                    <div key={r.label} style={{ backgroundColor: "rgba(15,23,42,0.85)", borderRadius: 16, padding: "14px 22px", border: "1px solid rgba(255,255,255,0.12)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                        <span style={{ color: "#e2e8f0", fontSize: 28, fontWeight: 700 }}>{r.label}</span>
                        <span style={{ color: barColor, fontSize: 30, fontWeight: 900 }}>
                          {Math.round(r.value * p)} {r.unit || ""}
                        </span>
                      </div>
                      <div style={{ height: 14, backgroundColor: "#1e293b", borderRadius: 999, overflow: "hidden" }}>
                        <div style={{ width: `${Math.max(6, widthPct)}%`, height: "100%", backgroundColor: barColor }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <Stickman pose="pointing" scale={0.75} />
                <div style={{ color: "#86efac", fontSize: 29, fontWeight: 800 }}>
                  {scene.footerNote || "Xem nguyên nhân ngay 👉"}
                </div>
              </div>
            </>
          );
        })()}

        {scene.type === "lfp_science" && (() => {
          const dashProgress = interpolate(frame, [10, 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <>
              <div>
                <div style={{ color: accent, fontSize: 28, fontWeight: 800, marginBottom: 8 }}>{scene.tag}</div>
                <div style={{ color: "#fff", fontSize: 48, fontWeight: 900, lineHeight: 1.18 }}>{scene.headline}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                <svg width="460" height="140" viewBox="0 0 460 140" style={{ backgroundColor: "rgba(15,23,42,0.85)", borderRadius: 18, border: "1px solid rgba(251,191,36,0.35)" }}>
                  <text x="20" y="28" fill="#94a3b8" fontSize="16" fontWeight="700">ĐƯỜNG CONG ĐIỆN ÁP PIN LFP</text>
                  <path
                    d="M 35 110 Q 65 75 110 72 L 350 70 Q 395 65 425 32"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray="460"
                    strokeDashoffset={460 * (1 - dashProgress)}
                  />
                  <rect x="115" y="45" width="230" height="45" rx="8" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" strokeDasharray="4 4" />
                  <text x="230" y="114" textAnchor="middle" fill="#fbbf24" fontSize="15" fontWeight="800">
                    {scene.curveLabel || "Dải 20%–90% phẳng lì → BMS khó đo chuẩn!"}
                  </text>
                </svg>
                <AnimatedBatteryPack mode={scene.batteryMode || "unbalanced"} scale={0.95} />
              </div>
            </>
          );
        })()}

        {scene.type === "checklist" && (
          <>
            <div>
              <div style={{ color: accent, fontSize: 28, fontWeight: 800, marginBottom: 8 }}>{scene.tag}</div>
              <div style={{ color: "#fff", fontSize: 48, fontWeight: 900, lineHeight: 1.15 }}>{scene.headline}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {(scene.items || []).map((it, idx) => {
                const s = interpolate(frame, [idx * 30, idx * 30 + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                const c = it.color || "#4ade80";
                return (
                  <div
                    key={it.title}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      backgroundColor: "rgba(15, 23, 42, 0.88)",
                      borderLeft: `8px solid ${c}`,
                      borderRadius: 18,
                      padding: "16px 22px",
                      opacity: s,
                    }}
                  >
                    <span style={{ color: c, fontSize: 38, fontWeight: 900 }}>{idx + 1}.</span>
                    <span style={{ color: "#f8fafc", fontSize: 29, fontWeight: 800 }}>{it.title}</span>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <AnimatedBatteryPack mode="balanced" scale={0.82} />
            </div>
          </>
        )}

        {scene.type === "cta" && (() => {
          const pop = spring({ frame, fps, config: { damping: 10, stiffness: 160 } });
          return (
            <>
              <div style={{ transform: `scale(${pop})`, textAlign: "center" }}>
                <div style={{ color: accent, fontSize: 52, fontWeight: 900, lineHeight: 1.2 }}>
                  {scene.headline}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                <Stickman pose="happy" scale={1.15} color={accent} />
                {scene.cta && (
                  <div
                    style={{
                      background: "linear-gradient(90deg, #0284c7, #16a34a)",
                      borderRadius: 20,
                      padding: "20px 30px",
                      color: "#fff",
                      fontSize: 31,
                      fontWeight: 900,
                      textAlign: "center",
                    }}
                  >
                    {scene.cta}
                  </div>
                )}
              </div>
            </>
          );
        })()}
      </AbsoluteFill>

      <SubtitleTrack
        text={scene.subtitle || scene.voiceover}
        highlight={scene.highlight}
      />
    </AbsoluteFill>
  );
};

export const DynamicVideo: React.FC<VideoScript> = (script) => {
  const { fps } = useVideoConfig();
  let cursorFrame = 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060b19",
        fontFamily: "Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      {script.scenes.map((scene) => {
        const sceneFrames = Math.max(30, Math.round(scene.durationSec * fps));
        const fromFrame = cursorFrame;
        cursorFrame += sceneFrames;

        return (
          <Sequence key={scene.id} from={fromFrame} durationInFrames={sceneFrames}>
            <SceneRenderer scene={scene} frames={sceneFrames} />
          </Sequence>
        );
      })}

      {/* Logo kênh cố định trong Safe Zone góc trên phải */}
      <div
        style={{
          position: "absolute",
          top: 245,
          right: 48,
          width: 92,
          height: 92,
          borderRadius: "50%",
          overflow: "hidden",
          boxShadow: "0 6px 20px rgba(0, 0, 0, 0.55)",
          border: "2px solid rgba(255, 255, 255, 0.35)",
          opacity: 0.92,
          zIndex: 40,
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("assets/logo.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    </AbsoluteFill>
  );
};
