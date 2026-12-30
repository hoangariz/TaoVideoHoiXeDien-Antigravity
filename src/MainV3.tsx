import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Stickman } from "./components/Stickman";
import { KenBurnsBg } from "./components/KenBurnsBg";

// Safe-zone wrapper for TikTok / YouTube Shorts / Reels:
// Top 260px reserved for platform header/search
// Bottom 450px reserved for channel name, caption, music ticker
// Right 145px reserved for Like / Comment / Share / Save buttons
const SAFE_ZONE_STYLE: React.CSSProperties = {
  paddingTop: 270,
  paddingBottom: 460,
  paddingLeft: 56,
  paddingRight: 145,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const Beat1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 10, stiffness: 180 } });
  const km = Math.round(interpolate(frame, [15, 65], [478, 452], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/ev-suv.jpg" duration={105} startScale={1.08} endScale={1.2} overlayOpacity={0.55} />
      <AbsoluteFill style={SAFE_ZONE_STYLE}>
        <div style={{ transform: `scale(${pop})`, transformOrigin: "left center" }}>
          <div style={{ display: "inline-block", backgroundColor: "#ef4444", color: "#fff", fontSize: 28, fontWeight: 900, padding: "8px 20px", borderRadius: 12, marginBottom: 18 }}>
            CHỦ XE VF6 HOANG MANG
          </div>
          <div style={{ color: "#ffffff", fontSize: 64, fontWeight: 900, lineHeight: 1.15, textShadow: "0 6px 24px rgba(0,0,0,0.9)" }}>
            Mới đi <span style={{ color: "#38bdf8" }}>2.700 km</span>
            <br />
            pin tụt còn <span style={{ color: "#f87171" }}>{km} km?!</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <Stickman pose="panicked" scale={1.15} />
          <div
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.85)",
              border: "3px solid #f87171",
              borderRadius: 24,
              padding: "20px 26px",
              color: "#fca5a5",
              fontSize: 34,
              fontWeight: 800,
              maxWidth: 480,
            }}
          >
            “Có phải pin bị chai sớm rồi không các bác?!”
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Beat2Twist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flyX = interpolate(frame, [20, 50], [0, 900], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flyRotate = interpolate(frame, [20, 50], [0, 35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const punch = spring({ frame: frame - 28, fps, config: { damping: 10, stiffness: 170 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <AbsoluteFill style={SAFE_ZONE_STYLE}>
        {/* Slapped-away myth */}
        <div
          style={{
            backgroundColor: "#7f1d1d",
            border: "4px solid #ef4444",
            borderRadius: 24,
            padding: "24px 32px",
            color: "#fecaca",
            fontSize: 52,
            fontWeight: 900,
            textAlign: "center",
            transform: `translateX(${flyX}px) rotate(${flyRotate}deg)`,
          }}
        >
          ❌ PIN CHAI SỚM?
        </div>

        {/* Truth punch */}
        <div style={{ transform: `scale(${punch})`, textAlign: "left" }}>
          <div style={{ color: "#4ade80", fontSize: 66, fontWeight: 900, lineHeight: 1.15 }}>
            TỈNH LẠI ĐI!
          </div>
          <div style={{ color: "#f8fafc", fontSize: 46, fontWeight: 800, marginTop: 12 }}>
            2.700 km gần như <span style={{ color: "#facc15" }}>KHÔNG THỂ</span> chai pin!
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <Stickman pose="slap" scale={1.25} color="#4ade80" />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Beat3Proof: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = [
    { odo: "Xe mới", km: "485 km", color: "#38bdf8" },
    { odo: "1,6 vạn km", km: "475 km", color: "#4ade80" },
    { odo: "3,5 vạn km", km: "456 km", color: "#a3e635" },
    { odo: "8,0 vạn km", km: "444 km", color: "#facc15" },
  ];

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/ev-cockpit.jpg" duration={150} startScale={1.05} endScale={1.18} overlayOpacity={0.7} />
      <AbsoluteFill style={SAFE_ZONE_STYLE}>
        <div>
          <div style={{ color: "#38bdf8", fontSize: 30, fontWeight: 800, marginBottom: 10 }}>
            SỐ LIỆU THẬT TỪ ANH EM VF6
          </div>
          <div style={{ color: "#fff", fontSize: 52, fontWeight: 900, lineHeight: 1.15 }}>
            Chạy 8 vạn mới mất ~8%!
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {rows.map((r, i) => {
            const show = interpolate(frame, [i * 18, i * 18 + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div
                key={r.odo}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: "rgba(15, 23, 42, 0.82)",
                  borderLeft: `8px solid ${r.color}`,
                  borderRadius: 16,
                  padding: "18px 26px",
                  opacity: show,
                  transform: `translateX(${(1 - show) * -40}px)`,
                }}
              >
                <span style={{ color: "#e2e8f0", fontSize: 34, fontWeight: 700 }}>{r.odo}</span>
                <span style={{ color: r.color, fontSize: 40, fontWeight: 900 }}>{r.km}</span>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Stickman pose="pointing" scale={0.9} />
          <div style={{ color: "#86efac", fontSize: 34, fontWeight: 800 }}>
            Vậy tại sao xe đi ít lại tụt km? 👉
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Beat4Reason: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 15, fps, config: { damping: 12, stiffness: 150 } });

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/ev-battery.jpg" duration={135} startScale={1.0} endScale={1.14} overlayOpacity={0.55} />
      <AbsoluteFill style={SAFE_ZONE_STYLE}>
        <div>
          <div style={{ color: "#fbbf24", fontSize: 30, fontWeight: 800, marginBottom: 10 }}>
            THỦ PHẠM THỰC SỰ
          </div>
          <div style={{ color: "#fff", fontSize: 54, fontWeight: 900, lineHeight: 1.18 }}>
            Đi ít quá → <span style={{ color: "#38bdf8" }}>BMS ngủ quên!</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <Stickman pose="lazy" scale={1.1} color="#fbbf24" />
          <div
            style={{
              transform: `scale(${pop})`,
              backgroundColor: "rgba(15, 23, 42, 0.86)",
              border: "2px solid #38bdf8",
              borderRadius: 22,
              padding: "24px 28px",
              color: "#e2e8f0",
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.4,
            }}
          >
            Cất xe lâu, ít xả-sạc sâu khiến mạch quản lý pin chưa cân bằng được Cell → <span style={{ color: "#f87171" }}>báo tụt ảo!</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Beat5Fix: React.FC = () => {
  const frame = useCurrentFrame();
  const items = [
    { num: "1", text: "Sạc đầy 100% định kỳ để cân bằng Cell", color: "#4ade80" },
    { num: "2", text: "Nhấn giữ ODO, Reset hành trình A/B về 0", color: "#38bdf8" },
    { num: "3", text: "Chạy đều hơn — số km sẽ tự tăng lại!", color: "#fbbf24" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      <AbsoluteFill style={SAFE_ZONE_STYLE}>
        <div style={{ color: "#4ade80", fontSize: 56, fontWeight: 900, lineHeight: 1.15 }}>
          3 CHIÊU FIX NGAY
          <br />
          <span style={{ color: "#fff", fontSize: 40 }}>CỰC ĐƠN GIẢN:</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {items.map((it, idx) => {
            const s = interpolate(frame, [idx * 35, idx * 35 + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div
                key={it.num}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  backgroundColor: "rgba(30, 41, 59, 0.9)",
                  borderLeft: `8px solid ${it.color}`,
                  borderRadius: 20,
                  padding: "22px 26px",
                  opacity: s,
                  transform: `scale(${0.88 + 0.12 * s})`,
                }}
              >
                <div style={{ color: it.color, fontSize: 48, fontWeight: 900 }}>{it.num}.</div>
                <div style={{ color: "#f8fafc", fontSize: 34, fontWeight: 800, lineHeight: 1.3 }}>
                  {it.text}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Beat6Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 10, stiffness: 160 } });

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/ev-suv.jpg" duration={90} startScale={1.12} endScale={1.22} overlayOpacity={0.68} />
      <AbsoluteFill style={SAFE_ZONE_STYLE}>
        <div style={{ transform: `scale(${pop})`, textAlign: "center" }}>
          <div style={{ color: "#4ade80", fontSize: 58, fontWeight: 900, lineHeight: 1.2 }}>
            XE BẠN 100% PIN
            <br />
            BÁO BAO NHIÊU KM?
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <Stickman pose="happy" scale={1.25} color="#4ade80" />
          <div
            style={{
              background: "linear-gradient(90deg, #0284c7, #16a34a)",
              borderRadius: 22,
              padding: "22px 34px",
              color: "#fff",
              fontSize: 34,
              fontWeight: 900,
              textAlign: "center",
            }}
          >
            COMMENT KHOE BÊN DƯỚI NHÉ! 👇
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MainV3: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#020617",
        fontFamily: "Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      <Sequence from={0} durationInFrames={105}>
        <Beat1Hook />
      </Sequence>
      <Sequence from={105} durationInFrames={105}>
        <Beat2Twist />
      </Sequence>
      <Sequence from={210} durationInFrames={150}>
        <Beat3Proof />
      </Sequence>
      <Sequence from={360} durationInFrames={135}>
        <Beat4Reason />
      </Sequence>
      <Sequence from={495} durationInFrames={135}>
        <Beat5Fix />
      </Sequence>
      <Sequence from={630} durationInFrames={90}>
        <Beat6Cta />
      </Sequence>
    </AbsoluteFill>
  );
};
