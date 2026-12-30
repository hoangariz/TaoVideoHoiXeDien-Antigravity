import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BatteryFull, RotateCcw, Car, Bookmark } from "lucide-react";

const TIPS = [
  {
    icon: <BatteryFull size={42} color="#4ade80" />,
    title: "1. Sạc đầy 100% định kỳ",
    desc: "Giúp BMS cân bằng lại các cell pin bị lệch.",
  },
  {
    icon: <RotateCcw size={42} color="#38bdf8" />,
    title: "2. Reset hành trình A / B về 0",
    desc: "Nhấn giữ ODO để đo quãng đường đi thực tế (đừng chỉ nhìn số dự kiến).",
  },
  {
    icon: <Car size={42} color="#fbbf24" />,
    title: "3. Tránh để xe nằm im quá lâu",
    desc: "Nếu ít đi, thỉnh thoảng chạy ngắn hoặc bật chế độ cắm trại 15-30p.",
  },
];

export const Scene4Checklist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({
    frame: frame - 140,
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: "110px 64px",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div
          style={{
            color: "#4ade80",
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 1.5,
            marginBottom: 16,
          }}
        >
          KINH NGHIỆM TỪ ANH EM CHẠY 1–8 VẠN KM
        </div>
        <div
          style={{
            color: "#f8fafc",
            fontSize: 54,
            fontWeight: 900,
            lineHeight: 1.25,
          }}
        >
          3 việc nên làm ngay để pin chuẩn lại
        </div>
      </div>

      {/* Checklist Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
        {TIPS.map((tip, idx) => {
          const itemSpring = spring({
            frame: frame - idx * 35,
            fps,
            config: { damping: 14, stiffness: 120 },
          });

          return (
            <div
              key={tip.title}
              style={{
                backgroundColor: "rgba(15, 23, 42, 0.9)",
                border: "2px solid rgba(148, 163, 184, 0.25)",
                borderRadius: 30,
                padding: "34px 36px",
                display: "flex",
                alignItems: "flex-start",
                gap: 26,
                transform: `scale(${0.9 + 0.1 * itemSpring})`,
                opacity: itemSpring,
              }}
            >
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 20,
                  backgroundColor: "rgba(30, 41, 59, 0.95)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {tip.icon}
              </div>
              <div>
                <div
                  style={{
                    color: "#f8fafc",
                    fontSize: 34,
                    fontWeight: 800,
                    marginBottom: 10,
                  }}
                >
                  {tip.title}
                </div>
                <div
                  style={{
                    color: "#cbd5e1",
                    fontSize: 28,
                    lineHeight: 1.4,
                  }}
                >
                  {tip.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div
        style={{
          background: "linear-gradient(90deg, #0284c7 0%, #16a34a 100%)",
          borderRadius: 28,
          padding: "32px 36px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
          transform: `scale(${ctaSpring})`,
          opacity: ctaSpring,
        }}
      >
        <Bookmark size={38} color="#ffffff" />
        <span style={{ color: "#ffffff", fontSize: 32, fontWeight: 800 }}>
          Xe bạn 100% pin đang báo bao nhiêu km? Comment bên dưới!
        </span>
      </div>
    </AbsoluteFill>
  );
};
