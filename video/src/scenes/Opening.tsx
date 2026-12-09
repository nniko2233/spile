import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { P } from "../brand/palette";
import { clamp, ease, LIGHT, Phrases, prog } from "./lib";

// Act 1, dark. One dot (Spile). Other dots appear, lines join them into a
// network, white pulses run along it. A short line grows beside one link,
// tips over like a clock hand and touches it: the deck's gradient colours
// ring out from the impact, the link breaks and the dark spreads node by node.
// Only Spile's dot stays lit, and grows into the light ground.
export const OPENING_S = 21;

const T = {
  dot: 0.6,
  others: 3.6,
  links: 4.6,
  pulses: 5.8,
  stem: 9.6,
  tip: 11.4,
  hit: 12.6,
  grow: 17.6,
};

export const NODES = [
  { x: 960, y: 520 }, // 0: Spile
  { x: 640, y: 400 },
  { x: 420, y: 540 },
  { x: 700, y: 680 },
  { x: 1220, y: 380 },
  { x: 1480, y: 500 },
  { x: 1260, y: 680 },
  { x: 900, y: 280 },
  { x: 1560, y: 740 },
  { x: 280, y: 360 },
];
export const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [4, 5], [5, 6], [6, 0],
  [1, 7], [7, 4], [5, 8], [2, 9], [9, 1], [6, 8],
];
const BROKEN = 4; // edge [0,4]

const hops = (() => {
  const d = NODES.map(() => Infinity);
  const q = [4];
  d[4] = 0;
  while (q.length) {
    const n = q.shift()!;
    for (const [a, b] of EDGES) {
      const m = a === n ? b : b === n ? a : -1;
      if (m > 0 && d[m] === Infinity) {
        d[m] = d[n] + 1;
        q.push(m);
      }
    }
  }
  return d;
})();

// The deck's gradient: teal, violet, pink.
const GRADIENT = ["#2fb4aa", P.violet, P.pink];

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const grow = prog(t, T.grow, T.grow + 2.4, Easing.in(Easing.cubic));
  const dotIn = prog(t, T.dot, T.dot + 1.2, Easing.out(Easing.cubic));
  const spileR = 7 * dotIn + grow * 1400;

  return (
    <AbsoluteFill style={{ background: P.night }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="impact" x1="0" y1="0" x2="1" y2="1">
            {GRADIENT.map((c, i) => (
              <stop key={c} offset={i / (GRADIENT.length - 1)} stopColor={c} />
            ))}
          </linearGradient>
        </defs>
        <Network t={t} />
        <circle cx={NODES[0].x} cy={NODES[0].y} r={spileR} fill={grow > 0.02 ? LIGHT : P.paper} />
      </svg>
      <Phrases
        t={t}
        ink={P.paper}
        lines={[
          { at: 1.2, until: 3.6, text: "this is spile" },
          { at: 6.0, until: 9.2, text: "a region moves on a few lines" },
          { at: 9.8, until: 12.4, text: "it takes one tree" },
          { at: 13.8, until: 17.2, text: "to stop them all" },
        ]}
      />
      <Phrases t={t} ink={P.night} lines={[{ at: 18.2, until: 21.5, text: "what if we knew which one?" }]} />
    </AbsoluteFill>
  );
};

const Network: React.FC<{ t: number }> = ({ t }) => {
  const darkAt = (n: number) => T.hit + 0.6 + hops[n] * 0.45;
  const lit = (n: number) => (n === 0 ? 1 : interpolate(t, [darkAt(n), darkAt(n) + 0.4], [1, 0.12], clamp));

  const a = NODES[0];
  const b = NODES[4];
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  let nx = -(b.y - a.y);
  let ny = b.x - a.x;
  const nl = Math.hypot(nx, ny);
  nx /= nl;
  ny /= nl;
  const base = { x: mx + nx * 90, y: my + ny * 90 };
  const stemLen = prog(t, T.stem, T.stem + 1.2) * 104;
  const tip = prog(t, T.tip, T.hit, Easing.in(Easing.quad));
  const up = -Math.PI / 2;
  const toLink = Math.atan2(my - base.y, mx - base.x);
  const ang = up + (toLink - up) * tip;
  const stemEnd = { x: base.x + Math.cos(ang) * stemLen, y: base.y + Math.sin(ang) * stemLen };
  const stemOp = interpolate(t, [T.hit + 1.5, T.hit + 2.5], [1, 0], clamp);

  return (
    <g>
      {EDGES.map(([i, j], k) => {
        const p = NODES[i];
        const q = NODES[j];
        const draw = prog(t, T.links + k * 0.08, T.links + k * 0.08 + 0.9);
        if (k === BROKEN) {
          const gap = prog(t, T.hit, T.hit + 0.8, Easing.out(Easing.cubic)) * 0.12;
          const op = t < T.hit ? 0.55 : interpolate(t, [T.hit, T.hit + 1.2], [0.9, 0.12], clamp);
          const half = (u: number) => ({ x: p.x + (q.x - p.x) * u, y: p.y + (q.y - p.y) * u });
          const e1 = half(Math.min(draw, 0.5 - gap));
          const e2 = half(Math.max(1 - draw, 0.5 + gap));
          return (
            <g key={k} opacity={op} stroke={P.paper} strokeWidth={1.3}>
              <line x1={p.x} y1={p.y} x2={e1.x} y2={e1.y} />
              {draw > 0.5 && <line x1={q.x} y1={q.y} x2={e2.x} y2={e2.y} />}
            </g>
          );
        }
        return (
          <line
            key={k}
            x1={p.x}
            y1={p.y}
            x2={p.x + (q.x - p.x) * draw}
            y2={p.y + (q.y - p.y) * draw}
            stroke={P.paper}
            strokeWidth={1.2}
            opacity={0.55 * Math.min(lit(i), lit(j))}
          />
        );
      })}

      {EDGES.map(([i, j], k) => {
        const p = NODES[i];
        const q = NODES[j];
        const stopAt = k === BROKEN ? T.hit : Math.min(i === 0 ? Infinity : darkAt(i), j === 0 ? Infinity : darkAt(j));
        if (t < T.pulses || t > stopAt) return null;
        const u = ((t - T.pulses) * 0.45 + k * 0.137) % 1;
        const d = k % 2 ? u : 1 - u;
        const on = interpolate(t, [T.pulses, T.pulses + 0.6], [0, 1], clamp);
        return <circle key={`p${k}`} cx={p.x + (q.x - p.x) * d} cy={p.y + (q.y - p.y) * d} r={2.6} fill={P.paper} opacity={on} />;
      })}

      {NODES.map((n, i) => {
        if (i === 0) return null;
        const appear = prog(t, T.others + i * 0.09, T.others + i * 0.09 + 0.6, Easing.out(Easing.back(2)));
        return <circle key={i} cx={n.x} cy={n.y} r={6 * appear} fill={P.paper} opacity={lit(i)} />;
      })}

      {t > T.stem && (
        <g opacity={stemOp}>
          <line x1={base.x} y1={base.y} x2={stemEnd.x} y2={stemEnd.y} stroke={P.paper} strokeWidth={2} strokeLinecap="round" />
          <circle cx={base.x} cy={base.y} r={3.5} fill={P.paper} />
        </g>
      )}

      {/* impact: rings in the deck's gradient colours, travelling outwards */}
      {[0, 0.25, 0.5].map((delay, i) => {
        const u = prog(t, T.hit + delay, T.hit + delay + 2.4, Easing.out(Easing.cubic));
        if (u <= 0 || u >= 1) return null;
        return (
          <circle
            key={i}
            cx={mx}
            cy={my}
            r={12 + u * 520}
            fill="none"
            stroke="url(#impact)"
            strokeWidth={3 - u * 2}
            opacity={(1 - u) * 0.9}
          />
        );
      })}
    </g>
  );
};

export { ease };
