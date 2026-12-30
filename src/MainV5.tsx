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
import {
  AnimatedBatteryPack,
  AnimatedEvCar,
  AnimatedGauge,
  SubtitleTrack,
  TechGridBg,
} from "./components/EvVectors";

// Vùng sân khấu an toàn cho Shorts/TikTok/Reels (chừa 260px trên, 145px phải, 630px dưới cho caption + dải Subtitle)
const STAGE_STYLE: React.CSSProperties = {
  paddingTop: 260,
  paddingBottom: 630,
  paddingLeft: 56,
  paddingRight: 145,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const Beat1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 170 } });
  const km = interpolate(frame, [15, 95], [485, 452], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <TechGridBg accent="#ef4444" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div style={{ transform: `scale(${pop})`, transformOrigin: "left center" }}>
          <div style={{ color: "#f87171", fontSize: 28, fontWeight: 900, letterSpacing: 1.5, marginBottom: 10 }}>
            HỎI ĐÁP CHỦ XE VF6 ECO
          </div>
          <div style={{ color: "#fff", fontSize: 56, fontWeight: 900, lineHeight: 1.15 }}>
            Mới đi <span style={{ color: "#38bdf8" }}>2.700 km</span>
            <br />
            100% pin đã tụt km?!
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <Stickman pose="panicked" scale={0.95} />
            <AnimatedGauge value={km} max={500} color="#f87171" label="BÁO 100% PIN" />
          </div>
          <AnimatedEvCar scale={0.9} driving={true} />
        </div>
      </AbsoluteFill>

      <SubtitleTrack
        text="VF6 Eco mới chạy 2.700 km mà báo 100% pin bị tụt, có phải chai pin sớm?"
        highlight="chai pin sớm"
      />
    </AbsoluteFill>
  );
};

const Beat2Specs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flyX = interpolate(frame, [15, 45], [0, 950], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flyRot = interpolate(frame, [15, 45], [0, 35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const specPop = spring({ frame: frame - 32, fps, config: { damping: 12, stiffness: 150 } });

  return (
    <AbsoluteFill>
      <TechGridBg accent="#38bdf8" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div
          style={{
            backgroundColor: "#7f1d1d",
            border: "4px solid #ef4444",
            borderRadius: 20,
            padding: "18px 26px",
            color: "#fecaca",
            fontSize: 46,
            fontWeight: 900,
            textAlign: "center",
            transform: `translateX(${flyX}px) rotate(${flyRot}deg)`,
          }}
        >
          ❌ PIN CHAI SỚM?
        </div>

        <div style={{ transform: `scale(${specPop})` }}>
          <div style={{ color: "#4ade80", fontSize: 30, fontWeight: 900, marginBottom: 10 }}>
            THÔNG SỐ CHÍNH HÃNG VF6 ECO
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ backgroundColor: "rgba(15,23,42,0.88)", borderLeft: "6px solid #38bdf8", borderRadius: 16, padding: "16px 22px", color: "#fff", fontSize: 30, fontWeight: 800 }}>
              🔋 Pin <span style={{ color: "#38bdf8" }}>LFP 59,6 kWh</span> — siêu bền, ít chai
            </div>
            <div style={{ backgroundColor: "rgba(15,23,42,0.88)", borderLeft: "6px solid #4ade80", borderRadius: 16, padding: "16px 22px", color: "#fff", fontSize: 30, fontWeight: 800 }}>
              🛣️ Chuẩn NEDC: <span style={{ color: "#4ade80" }}>485 km</span> (WLTP ~400 km)
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <Stickman pose="slap" scale={0.95} color="#4ade80" />
        </div>
      </AbsoluteFill>

      <SubtitleTrack
        text="Khoan đã! VF6 Eco dùng pin LFP 59,6 kWh cực bền, chuẩn hãng 485 km NEDC."
        highlight="pin LFP 59,6 kWh"
      />
    </AbsoluteFill>
  );
};

const Beat3Proof: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = [
    { odo: "Mới xuất xưởng", km: 485, color: "#38bdf8" },
    { odo: "Chạy 1,6 vạn km", km: 475, color: "#4ade80" },
    { odo: "Chạy 3,5 vạn km", km: 456, color: "#a3e635" },
    { odo: "Chạy 8,0 vạn km", km: 444, color: "#facc15" },
  ];

  return (
    <AbsoluteFill>
      <TechGridBg accent="#4ade80" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div>
          <div style={{ color: "#4ade80", fontSize: 28, fontWeight: 800, marginBottom: 8 }}>
            ĐỐI CHỨNG THỰC TẾ CỘNG ĐỒNG
          </div>
          <div style={{ color: "#fff", fontSize: 50, fontWeight: 900, lineHeight: 1.15 }}>
            Chạy 8 vạn mới mất ~8%!
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          {rows.map((r, i) => {
            const p = interpolate(frame, [i * 22, i * 22 + 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const widthPct = ((r.km - 360) / (500 - 360)) * 100 * p;
            return (
              <div key={r.odo} style={{ backgroundColor: "rgba(15,23,42,0.85)", borderRadius: 16, padding: "14px 22px", border: "1px solid rgba(255,255,255,0.12)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ color: "#e2e8f0", fontSize: 29, fontWeight: 700 }}>{r.odo}</span>
                  <span style={{ color: r.color, fontSize: 31, fontWeight: 900 }}>{Math.round(r.km * p)} km</span>
                </div>
                <div style={{ height: 14, backgroundColor: "#1e293b", borderRadius: 999, overflow: "hidden" }}>
                  <div style={{ width: `${Math.max(6, widthPct)}%`, height: "100%", backgroundColor: r.color }} />
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Stickman pose="pointing" scale={0.75} />
          <div style={{ color: "#86efac", fontSize: 30, fontWeight: 800 }}>
            Vậy tại sao đi ít lại tụt km? 👉
          </div>
        </div>
      </AbsoluteFill>

      <SubtitleTrack
        text="Thực tế anh em chạy tới 8 vạn km mà đồng hồ vẫn báo còn 444 cây số."
        highlight="444 cây số"
      />
    </AbsoluteFill>
  );
};

const Beat4LfpScience: React.FC = () => {
  const frame = useCurrentFrame();
  const dashProgress = interpolate(frame, [10, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <TechGridBg accent="#fbbf24" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div>
          <div style={{ color: "#fbbf24", fontSize: 28, fontWeight: 800, marginBottom: 8 }}>
            ĐẶC TÍNH KỸ THUẬT PIN LFP
          </div>
          <div style={{ color: "#fff", fontSize: 48, fontWeight: 900, lineHeight: 1.18 }}>
            Điện áp “phẳng” ở 20–90%
            <br />
            <span style={{ color: "#f87171" }}>→ BMS dễ đọc lệch!</span>
          </div>
        </div>

        {/* LFP Flat Voltage Curve + Unbalanced Battery SVG */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <svg width="460" height="140" viewBox="0 0 460 140" style={{ backgroundColor: "rgba(15,23,42,0.85)", borderRadius: 18, border: "1px solid rgba(251,191,36,0.35)" }}>
            <text x="20" y="28" fill="#94a3b8" fontSize="16" fontWeight="700">ĐƯỜNG CONG ĐIỆN ÁP PIN LFP</text>
            {/* Flat middle plateau */}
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
              Dải 20%–90% phẳng lì → BMS khó đo chuẩn!
            </text>
          </svg>

          <AnimatedBatteryPack mode="unbalanced" scale={0.95} />
        </div>
      </AbsoluteFill>

      <SubtitleTrack
        text="Pin LFP có điện áp phẳng ở dải 20–90%, đi ít khiến BMS chưa cân bằng cell."
        highlight="điện áp phẳng"
      />
    </AbsoluteFill>
  );
};

const Beat5Fix: React.FC = () => {
  const frame = useCurrentFrame();
  const items = [
    { num: "1", text: "Sạc đầy 100% (1 lần/tháng) để BMS cân Cell", color: "#4ade80" },
    { num: "2", text: "Nhấn giữ ODO, Reset hành trình A/B về 0", color: "#38bdf8" },
    { num: "3", text: "Chạy đều hơn — số km ước lượng sẽ tăng lại", color: "#fbbf24" },
  ];

  return (
    <AbsoluteFill>
      <TechGridBg accent="#4ade80" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div>
          <div style={{ color: "#4ade80", fontSize: 28, fontWeight: 800, marginBottom: 8 }}>
            KHUYẾN CÁO HÃNG & KINH NGHIỆM THỢ
          </div>
          <div style={{ color: "#fff", fontSize: 50, fontWeight: 900, lineHeight: 1.15 }}>
            3 việc làm ngay để pin chuẩn:
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {items.map((it, idx) => {
            const s = interpolate(frame, [idx * 35, idx * 35 + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div
                key={it.num}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  backgroundColor: "rgba(15, 23, 42, 0.88)",
                  borderLeft: `8px solid ${it.color}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                  opacity: s,
                }}
              >
                <span style={{ color: it.color, fontSize: 40, fontWeight: 900 }}>{it.num}.</span>
                <span style={{ color: "#f8fafc", fontSize: 30, fontWeight: 800 }}>{it.text}</span>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <AnimatedBatteryPack mode="balanced" scale={0.82} />
        </div>
      </AbsoluteFill>

      <SubtitleTrack
        text="Hãy sạc đầy 100% mỗi tháng một lần để BMS cân bằng cell và reset ODO."
        highlight="100% mỗi tháng"
      />
    </AbsoluteFill>
  );
};

const Beat6Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 10, stiffness: 160 } });

  return (
    <AbsoluteFill>
      <TechGridBg accent="#4ade80" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div style={{ transform: `scale(${pop})`, textAlign: "center" }}>
          <div style={{ color: "#4ade80", fontSize: 54, fontWeight: 900, lineHeight: 1.2 }}>
            XE BẠN 100% PIN
            <br />
            BÁO BAO NHIÊU KM?
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <Stickman pose="happy" scale={1.15} color="#4ade80" />
          <div
            style={{
              background: "linear-gradient(90deg, #0284c7, #16a34a)",
              borderRadius: 20,
              padding: "20px 30px",
              color: "#fff",
              fontSize: 32,
              fontWeight: 900,
            }}
          >
            COMMENT KHOE BÊN DƯỚI NHÉ! 👇
          </div>
        </div>
      </AbsoluteFill>

      <SubtitleTrack
        text="Xe bạn sạc đầy đang báo bao nhiêu km? Bình luận chia sẻ bên dưới nhé!"
        highlight="bao nhiêu km"
      />
    </AbsoluteFill>
  );
};

export const MainV5: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060b19",
        fontFamily: "Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      {/* Total: 1080 frames = 36 seconds @ 30fps */}
      <Sequence from={0} durationInFrames={150}>
        <Beat1Hook />
      </Sequence>
      <Sequence from={150} durationInFrames={150}>
        <Beat2Specs />
      </Sequence>
      <Sequence from={300} durationInFrames={210}>
        <Beat3Proof />
      </Sequence>
      <Sequence from={510} durationInFrames={210}>
        <Beat4LfpScience />
      </Sequence>
      <Sequence from={720} durationInFrames={210}>
        <Beat5Fix />
      </Sequence>
      <Sequence from={930} durationInFrames={150}>
        <Beat6Cta />
      </Sequence>
    </AbsoluteFill>
  );
};
