import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "./brand/fonts";

// Setup check only, not part of the film. Palette and type are SPILE's
// (PROJECT.md, "Look"): misty grey-green backdrop, near-black card, Outfit,
// and the three risk colours as the only saturated ones.

const C = {
  backdrop: "#9ba198",
  mist: "#b4b9b0",
  card: "#111311",
  white: "#f4f5f1",
  red: "#d94a3a",
  amber: "#e0a43a",
  green: "#5fae5a",
};

export const TestComposition = () => {
  return (
    <Composition
      id="SetupTest"
      component={SetupTest}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

const RING_R = 120;
const RING_LEN = 2 * Math.PI * RING_R;

export const SetupTest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 200 } });
  const ring = interpolate(frame, [15, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const word = interpolate(frame, [40, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slogan = interpolate(frame, [80, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const out = interpolate(frame, [135, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 50%, ${C.mist}, ${C.backdrop} 70%)`,
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 1100,
          height: 560,
          borderRadius: 28,
          background: C.card,
          opacity: cardIn * out,
          transform: `translateY(${(1 - cardIn) * 40}px)`,
          display: "flex",
          alignItems: "center",
          gap: 80,
          padding: "0 110px",
          boxSizing: "border-box",
        }}
      >
        <svg width={300} height={300} viewBox="0 0 300 300">
          <circle cx={150} cy={150} r={RING_R} fill="none" stroke="#2a2d2a" strokeWidth={14} />
          <circle
            cx={150}
            cy={150}
            r={RING_R}
            fill="none"
            stroke={C.white}
            strokeWidth={14}
            strokeLinecap="round"
            strokeDasharray={RING_LEN}
            strokeDashoffset={RING_LEN * (1 - ring)}
            transform="rotate(-90 150 150)"
          />
          <circle cx={150} cy={150} r={26} fill={C.white} />
        </svg>
        <div style={{ color: C.white }}>
          <div
            style={{
              fontSize: 150,
              fontWeight: 500,
              letterSpacing: 12,
              opacity: word,
              transform: `translateX(${(1 - word) * 30}px)`,
            }}
          >
            SPILE
          </div>
          <div style={{ fontSize: 44, fontWeight: 300, opacity: slogan, marginTop: 8, whiteSpace: "nowrap" }}>
            For Reliable Infrastructure
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 40 }}>
            {[C.red, C.amber, C.green].map((c, i) => {
              const s = spring({ frame: frame - 95 - i * 6, fps, config: { damping: 14 } });
              return (
                <div
                  key={c}
                  style={{ width: 28, height: 28, borderRadius: 14, background: c, transform: `scale(${s})` }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
