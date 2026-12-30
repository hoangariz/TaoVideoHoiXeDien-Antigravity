import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BatteryFull, RotateCcw, Car, MessageCircle } from "lucide-react";
import { KenBurnsBg } from "./KenBurnsBg";

const TIPS = [
  {
    icon: <BatteryFull size={38} color="#4ade80" />,
    title: "Sạc đầy 100% định kỳ",
    desc: "Để BMS cân bằng lại toàn bộ cell pin.",
  },
  {
    icon: <RotateCcw size={38} color="#38bdf8" />,
    title: "Reset hành trình A / B về 0",
    desc: "Nhấn giữ ODO để đo quãng đường thực tế.",
  },
  {
    icon: <Car size={38} color="#fbbf24" />,
    title: "Chạy đều hơn, tránh để nằm im lâu",
    desc: "Quen chân ga + chu kỳ xả sạc đều, số km tự tăng lại!",
  },
];

export const Scene4V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({
    frame: frame - 130,
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/ev-suv.jpg" duration={240} startScale={1.12} endScale={1.22} overlayOpacity={0.68} />

      <AbsoluteFill
        style={{
          padding: "110px 60px",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              color: "#4ade80",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 14,
              textShadow: "0 4px 16px rgba(0,0,0,0.85)",
            }}
          >
            CÁCH XỬ LÝ TỪ ANH EM CHẠY 1–8 VẠN
          </div>
          <div
            style={{
              color: "#ffffff",
              fontSize: 56,
              fontWeight: 900,
              lineHeight: 1.2,
              textShadow: "0 8px 32px rgba(0,0,0,0.9)",
            }}
          >
            3 việc làm ngay để pin chuẩn lại
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {TIPS.map((t, idx) => {
            const s = spring({
              frame: frame - idx * 32,
              fps,
              config: { damping: 14, stiffness: 120 },
            });

            return (
              <div
                key={t.title}
                style={{
                  backdropFilter: "blur(16px)",
                  backgroundColor: "rgba(15, 23, 42, 0.65)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 24,
                  padding: "28px 32px",
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  transform: `translateY(${(1 - s) * 35}px)`,
                  opacity: s,
                }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 18,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {t.icon}
                </div>
                <div>
                  <div style={{ color: "#ffffff", fontSize: 34, fontWeight: 800, marginBottom: 6 }}>
                    {t.title}
                  </div>
                  <div style={{ color: "#cbd5e1", fontSize: 27, lineHeight: 1.35 }}>
                    {t.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            background: "linear-gradient(90deg, #0284c7 0%, #16a34a 100%)",
            borderRadius: 24,
            padding: "28px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            boxShadow: "0 16px 40px rgba(2, 132, 199, 0.35)",
            transform: `scale(${ctaSpring})`,
            opacity: ctaSpring,
          }}
        >
          <MessageCircle size={36} color="#ffffff" />
          <span style={{ color: "#ffffff", fontSize: 31, fontWeight: 800 }}>
            Xe bạn 100% pin đang báo bao nhiêu km? Comment nhé!
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
