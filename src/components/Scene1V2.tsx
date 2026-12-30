import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AlertTriangle, BatteryCharging } from "lucide-react";
import { KenBurnsBg } from "./KenBurnsBg";

export const Scene1V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - 5,
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  const bottomSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const odo = interpolate(frame, [20, 75], [0, 2700], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const km = interpolate(frame, [45, 95], [478, 452], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/ev-suv.jpg" duration={180} startScale={1.0} endScale={1.12} overlayOpacity={0.35} />

      <AbsoluteFill
        style={{
          padding: "110px 60px",
          justifyContent: "space-between",
        }}
      >
        {/* Top Editorial Headline (No heavy box) */}
        <div
          style={{
            transform: `translateY(${(1 - titleSpring) * -35}px)`,
            opacity: titleSpring,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              color: "#f87171",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 18,
              textShadow: "0 4px 16px rgba(0,0,0,0.8)",
            }}
          >
            <AlertTriangle size={28} color="#f87171" /> HỎI ĐÁP XE ĐIỆN
          </div>

          <div
            style={{
              color: "#ffffff",
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.18,
              textShadow: "0 8px 32px rgba(0,0,0,0.85)",
            }}
          >
            VF6 Eco mới chạy{" "}
            <span style={{ color: "#38bdf8" }}>2.700 km</span>
            <br />
            đã tụt km pin?
          </div>
        </div>

        {/* Bottom Translucent Telemetry Strip */}
        <div
          style={{
            transform: `translateY(${(1 - bottomSpring) * 40}px)`,
            opacity: bottomSpring,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 20,
              marginBottom: 28,
            }}
          >
            <div
              style={{
                flex: 1,
                backdropFilter: "blur(14px)",
                backgroundColor: "rgba(15, 23, 42, 0.65)",
                borderLeft: "5px solid #38bdf8",
                borderRadius: 18,
                padding: "20px 24px",
              }}
            >
              <div style={{ color: "#94a3b8", fontSize: 24, fontWeight: 600 }}>
                ODO hiện tại
              </div>
              <div style={{ color: "#ffffff", fontSize: 48, fontWeight: 900 }}>
                {Math.round(odo).toLocaleString("vi-VN")} km
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backdropFilter: "blur(14px)",
                backgroundColor: "rgba(15, 23, 42, 0.65)",
                borderLeft: "5px solid #f87171",
                borderRadius: 18,
                padding: "20px 24px",
              }}
            >
              <div
                style={{
                  color: "#94a3b8",
                  fontSize: 24,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <BatteryCharging size={24} color="#f87171" /> Báo 100% pin
              </div>
              <div style={{ color: "#f87171", fontSize: 48, fontWeight: 900 }}>
                {Math.round(km)} km ↓
              </div>
            </div>
          </div>

          <div
            style={{
              color: "#e2e8f0",
              fontSize: 38,
              fontWeight: 700,
              textAlign: "center",
              textShadow: "0 4px 16px rgba(0,0,0,0.9)",
            }}
          >
            Có phải{" "}
            <span style={{ color: "#f87171", textDecoration: "underline" }}>
              pin bị chai sớm
            </span>{" "}
            như nhiều người lo? 👇
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
