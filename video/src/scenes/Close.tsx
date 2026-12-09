import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "../brand/fonts";
import { P } from "../brand/palette";
import { clamp, Phrases, prog, rnd } from "./lib";
import { NODES } from "./Opening";
import { interpolate } from "remotion";

// Act 7, dark. Everything leaves but Spile's dot. Rings open around it like a
// tree's growth rings, slightly uneven. Then the name, the acronym with its
// stubborn (E), the slogan, and last: for spile.
export const CLOSE_S = 20;

const C = NODES[0];

export const Close: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const word = prog(t, 6.0, 7.2, Easing.out(Easing.cubic));
  const acr = prog(t, 7.8, 9.0);
  const e = prog(t, 10.0, 10.6, Easing.out(Easing.back(2.2)));
  const slogan = prog(t, 11.6, 12.8);
  const titleOut = interpolate(t, [15.6, 16.6], [1, 0], clamp);
  const ringsOut = interpolate(t, [15.6, 17.0], [1, 0.25], clamp);

  const letters: [string, string][] = [
    ["S", "ecure"],
    ["P", "rogramming"],
    ["I", "n"],
    ["L", "and"],
  ];

  return (
    <AbsoluteFill style={{ background: P.night, fontFamily }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: 11 }, (_, i) => {
          const u = prog(t, 0.4 + i * 0.42, 3.4 + i * 0.42, Easing.out(Easing.cubic));
          const r = (24 + i * 34 + rnd(i) * 10) * u;
          const wob = 1 + (rnd(i + 5) - 0.5) * 0.06;
          return (
            <ellipse
              key={i}
              cx={C.x}
              cy={C.y}
              rx={r * wob}
              ry={r / wob}
              fill="none"
              stroke={P.paper}
              strokeWidth={1}
              opacity={(0.5 - i * 0.035) * ringsOut}
            />
          );
        })}
        <circle cx={C.x} cy={C.y} r={7} fill={P.paper} />
      </svg>

      <div style={{ position: "absolute", top: 760, width: "100%", textAlign: "center", color: P.paper, opacity: titleOut }}>
        <div style={{ fontSize: 64, fontWeight: 500, letterSpacing: 18, opacity: word, transform: `translateY(${(1 - word) * 16}px)` }}>
          SPILE
        </div>
        <div style={{ fontSize: 26, fontWeight: 300, marginTop: 10, opacity: acr, color: P.dim }}>
          {letters.map(([a, rest]) => (
            <span key={a} style={{ marginRight: 12 }}>
              <span style={{ color: P.paper, fontWeight: 500 }}>{a}</span>
              {rest}
            </span>
          ))}
          <span>
            <span style={{ display: "inline-block", color: P.paper, fontWeight: 500, opacity: e, transform: `scale(${0.3 + 0.7 * e})` }}>(E)</span>
            Assets
          </span>
        </div>
        <div style={{ fontSize: 30, fontWeight: 300, marginTop: 30, opacity: slogan }}>For Reliable Infrastructure</div>
      </div>

      <Phrases t={t} ink={P.paper} top={760} lines={[{ at: 17.0, until: 20.5, text: "for spile" }]} />
    </AbsoluteFill>
  );
};
