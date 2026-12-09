import { Easing, interpolate } from "remotion";
import { fontFamily, monoFamily } from "../brand/fonts";
import { P } from "../brand/palette";

export const W = 1920;
export const H = 1080;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.inOut(Easing.cubic);

// 0..1 between two times, eased.
export const prog = (t: number, a: number, b: number, e = ease) =>
  interpolate(t, [a, b], [0, 1], { ...clamp, easing: e });

// 1 between `a` and `b`, fading in and out over `f` seconds.
export const window_ = (t: number, a: number, b: number, f = 0.5) =>
  interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// Deterministic pseudo-random in [0, 1).
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export type Line = { at: number; until: number; text: string };

// One phrase at a time, centred low in the frame, revealed word by word from
// faint to full, as in the reference film.
export const Phrases: React.FC<{
  t: number;
  lines: Line[];
  ink: string;
  top?: number;
  size?: number;
}> = ({ t, lines, ink, top = 880, size = 40 }) => {
  const p = lines.find((ph) => t >= ph.at && t < ph.until);
  if (!p) return null;
  const words = p.text.split(" ");
  const out = interpolate(t, [p.until - 0.5, p.until], [1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        top,
        width: "100%",
        textAlign: "center",
        fontFamily,
        fontSize: size,
        fontWeight: 300,
        letterSpacing: 0.4,
        color: ink,
        opacity: out,
      }}
    >
      {words.map((wd, i) => {
        const on = interpolate(t, [p.at + i * 0.2, p.at + i * 0.2 + 0.5], [0, 1], clamp);
        return (
          <span key={i} style={{ opacity: 0.18 + 0.82 * on }}>
            {wd}
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </div>
  );
};

// Small letterspaced uppercase label, the deck's eyebrow style.
export const Label: React.FC<{
  x: number;
  y: number;
  text: string;
  fill: string;
  op?: number;
  anchor?: "start" | "middle" | "end";
  size?: number;
}> = ({ x, y, text, fill, op = 1, anchor = "middle", size = 16 }) => (
  <text
    x={x}
    y={y}
    fill={fill}
    opacity={op}
    fontFamily={monoFamily}
    fontSize={size}
    letterSpacing={4}
    textAnchor={anchor}
  >
    {text}
  </text>
);

export const LIGHT = P.mist;
export const INK = P.night;
