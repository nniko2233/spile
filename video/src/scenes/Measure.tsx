import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { P } from "../brand/palette";
import { clamp, INK, Label, LIGHT, lerp, Phrases, prog, rnd } from "./lib";

// Act 2, light. The geometry of one tree: a line (the link) and a short
// vertical line (the tree) at distance d. A circle of radius h around the
// tree's foot shows where it can land. If the circle reaches the link, the
// tree is in reach: d <= h. Then many trees along the link; the ones that
// reach turn solid and drift together into a cloud of 146 dots.
export const MEASURE_S = 30;

const LINK_Y = 360; // the link, horizontal, once there are many trees
const LINK_X = 1190; // the link, upright, for the single tree
const FOOT = { x: 900, y: 560 };
const H1 = 330; // tree height, px: taller than its distance (290)
const D1 = LINK_X - FOOT.x;

export const Measure: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const link = prog(t, 0.2, 1.6);
  const stem = prog(t, 1.6, 3.0);
  const dLine = prog(t, 4.4, 5.4);
  const circle = prog(t, 7.4, 9.4);
  const hits = prog(t, 9.4, 9.9, Easing.out(Easing.back(3)));
  const formula = prog(t, 11.2, 12.0);
  const single = interpolate(t, [13.6, 14.6], [1, 0], clamp);

  // Many trees along the link (from 14 s).
  const many = prog(t, 14.2, 16.4);
  const rings = prog(t, 16.8, 18.8);
  const sortOut = prog(t, 19.6, 20.6);
  const gather = prog(t, 22.6, 25.6);

  const trees = Array.from({ length: 34 }, (_, i) => {
    const x = 180 + i * 46 + rnd(i) * 20;
    const d = 140 + rnd(i + 50) * 260;
    const h = 120 + rnd(i + 90) * 240;
    return { x, y: LINK_Y + d, d, h, reach: d <= h };
  });
  const reaching = trees.filter((tr) => tr.reach);

  // The cloud: 146 dots, the reaching trees plus their neighbours on the hillside.
  const cloud = Array.from({ length: 146 }, (_, i) => {
    const a = rnd(i + 7) * Math.PI * 2;
    const r = Math.sqrt(rnd(i + 13)) * 150;
    return { x: 960 + Math.cos(a) * r * 1.5, y: 560 + Math.sin(a) * r * 0.75 };
  });

  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* the link: upright beside the single tree, then across for the many */}
        <line x1={LINK_X} x2={LINK_X} y1={500 - 400 * link} y2={500 + 400 * link} stroke={INK} strokeWidth={1.6} opacity={single} />
        <Label x={LINK_X + 18} y={120} text="LINE" fill={INK} anchor="start" op={link * single} />
        <line x1={960 - 800 * many} x2={960 + 800 * many} y1={LINK_Y} y2={LINK_Y} stroke={INK} strokeWidth={1.6} opacity={many * (1 - gather * 0.85)} />

        {/* one tree */}
        <g opacity={single}>
          <line x1={FOOT.x} y1={FOOT.y} x2={FOOT.x} y2={FOOT.y - H1 * stem} stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
          <circle cx={FOOT.x} cy={FOOT.y} r={5 * stem} fill={INK} />
          <Label x={FOOT.x + 22} y={FOOT.y - H1 / 2} text="h" fill={INK} anchor="start" op={stem} size={22} />

          <line x1={FOOT.x} x2={FOOT.x + D1 * dLine} y1={FOOT.y + 40} y2={FOOT.y + 40} stroke={P.dim} strokeWidth={1.4} strokeDasharray="6 6" />
          <Label x={FOOT.x + D1 / 2} y={FOOT.y + 74} text="d" fill={P.dim} op={dLine} size={22} />

          <circle
            cx={FOOT.x}
            cy={FOOT.y}
            r={H1}
            fill="none"
            stroke={INK}
            strokeWidth={1.2}
            strokeDasharray={`${2 * Math.PI * H1 * circle} ${2 * Math.PI * H1}`}
            transform={`rotate(-90 ${FOOT.x} ${FOOT.y})`}
            opacity={0.6}
          />
          {[-1, 1].map((s) => {
            const dy = Math.sqrt(H1 * H1 - D1 * D1);
            return <circle key={s} cx={LINK_X} cy={FOOT.y + s * dy} r={8 * hits} fill={INK} />;
          })}
          <Label x={460} y={360} text="d ≤ h" fill={INK} op={formula} size={34} />
        </g>

        {/* many trees */}
        {trees.map((tr, i) => {
          const op = many * (tr.reach ? 1 : 1 - sortOut * 0.8) * (1 - gather);
          const stemH = Math.min(tr.h, tr.d + 40) * 0.45 * many;
          return (
            <g key={i} opacity={op}>
              <line x1={tr.x} y1={tr.y} x2={tr.x} y2={tr.y - stemH} stroke={INK} strokeWidth={1.4} />
              <circle
                cx={tr.x}
                cy={tr.y}
                r={tr.h * rings}
                fill="none"
                stroke={tr.reach ? INK : P.dim}
                strokeWidth={tr.reach ? 1 : 0.7}
                opacity={tr.reach ? 0.45 : 0.25 * (1 - sortOut)}
              />
              <circle cx={tr.x} cy={tr.y} r={tr.reach ? 4 + sortOut * 2 : 3} fill={tr.reach ? INK : P.dim} />
            </g>
          );
        })}

        {/* the cloud of 146 */}
        {cloud.map((c, i) => {
          const src = reaching[i % reaching.length];
          const u = prog(t, 22.6 + (i % 12) * 0.06, 25.6 + (i % 12) * 0.06);
          if (u <= 0) return null;
          return (
            <circle
              key={i}
              cx={lerp(src.x, c.x, u)}
              cy={lerp(src.y, c.y, u)}
              r={2 + rnd(i + 3) * 4}
              fill={INK}
              opacity={Math.min(1, u * 2)}
            />
          );
        })}
      </svg>

      <Phrases
        t={t}
        ink={INK}
        top={950}
        lines={[
          { at: 1.6, until: 4.2, text: "every tree has a height" },
          { at: 4.6, until: 7.2, text: "and a distance to the line" },
          { at: 7.6, until: 10.8, text: "if it falls, it lands inside this circle" },
          { at: 11.2, until: 13.8, text: "taller than its distance: in reach" },
          { at: 14.6, until: 19.2, text: "so we measured the whole forest, from space" },
          { at: 19.6, until: 22.4, text: "most can fall without touching anything" },
          { at: 23.0, until: 26.6, text: "on one hillside, 146 can not" },
          { at: 26.8, until: 30, text: "canopy height, terrain, network: all open data" },
        ]}
      />
    </AbsoluteFill>
  );
};
