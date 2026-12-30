import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AlertTriangle, BatteryCharging, MessageSquareQuote } from "lucide-react";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const badgeScale = spring({
    frame: frame - 35,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  const odoProgress = interpolate(frame, [20, 75], [0, 2700], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const kmDrop = interpolate(frame, [45, 95], [478, 452], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = 0.85 + 0.15 * Math.sin(frame * 0.25);

  return (
    <AbsoluteFill
      style={{
        padding: "110px 64px",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Top Tag */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: "rgba(239, 68, 68, 0.16)",
          border: "2px solid rgba(239, 68, 68, 0.6)",
          padding: "14px 28px",
          borderRadius: 999,
          transform: `scale(${badgeScale})`,
        }}
      >
        <AlertTriangle size={32} color="#f87171" />
        <span
          style={{
            color: "#fca5a5",
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: 1.5,
            textTransform: "uppercase",
          }}
        >
          Nỗi lo của chủ xe điện mới
        </span>
      </div>

      {/* Main Question Card (Anonymous Facebook Post) */}
      <div
        style={{
          width: "100%",
          background: "linear-gradient(145deg, #1e293b 0%, #0f172a 100%)",
          border: "2px solid rgba(148, 163, 184, 0.25)",
          borderRadius: 36,
          padding: 48,
          boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
          transform: `translateY(${(1 - cardSpring) * 80}px)`,
          opacity: cardSpring,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 999,
              backgroundColor: "#334155",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MessageSquareQuote size={34} color="#38bdf8" />
          </div>
          <div>
            <div style={{ color: "#f8fafc", fontSize: 32, fontWeight: 700 }}>
              Chủ xe VinFast VF6 Eco
            </div>
            <div style={{ color: "#94a3b8", fontSize: 24 }}>
              Hỏi đáp cộng đồng • Ẩn danh
            </div>
          </div>
        </div>

        <div
          style={{
            color: "#f1f5f9",
            fontSize: 42,
            lineHeight: 1.45,
            fontWeight: 600,
          }}
        >
          “Xe mới mua đi được{" "}
          <span style={{ color: "#38bdf8", fontWeight: 800 }}>2.700 km</span>,
          lúc mới là 478 km/100%, giờ đi ít mà tụt xuống nhanh quá...{" "}
          <span style={{ color: "#f87171", fontWeight: 800 }}>
            Có phải pin bị chai sớm không?
          </span>
          ”
        </div>

        {/* Live Dashboard Metric Box */}
        <div
          style={{
            marginTop: 42,
            display: "flex",
            gap: 24,
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(15, 23, 42, 0.85)",
              borderRadius: 24,
              padding: "26px 28px",
              border: "1px solid rgba(56, 189, 248, 0.3)",
            }}
          >
            <div style={{ color: "#94a3b8", fontSize: 24, marginBottom: 8 }}>
              ODO hiện tại
            </div>
            <div style={{ color: "#38bdf8", fontSize: 52, fontWeight: 900 }}>
              {Math.round(odoProgress).toLocaleString("vi-VN")} km
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(15, 23, 42, 0.85)",
              borderRadius: 24,
              padding: "26px 28px",
              border: "1px solid rgba(248, 113, 113, 0.45)",
              opacity: pulse,
            }}
          >
            <div
              style={{
                color: "#94a3b8",
                fontSize: 24,
                marginBottom: 8,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <BatteryCharging size={24} color="#f87171" /> Báo 100% pin
            </div>
            <div style={{ color: "#f87171", fontSize: 52, fontWeight: 900 }}>
              {Math.round(kmDrop)} km ↓
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hook Caption */}
      <div
        style={{
          textAlign: "center",
          color: "#e2e8f0",
          fontSize: 40,
          fontWeight: 700,
          lineHeight: 1.4,
        }}
      >
        Đừng vội lo! Xem ngay số liệu thật
        <br />
        <span style={{ color: "#22c55e" }}>từ hàng loạt xe chạy 1 - 8 vạn km 👇</span>
      </div>
    </AbsoluteFill>
  );
};
