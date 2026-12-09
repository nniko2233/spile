import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "../brand/fonts";
import { glow, P } from "../brand/palette";

// Opening, in the reference's grammar: only dots, lines and circles.
// Spile's photo closes into a single dot. The dot finds others; lines join
// them into a network with traffic pulsing along it. One short vertical line
// grows beside a link, tips over like a clock hand, and the link breaks; the
// dark spreads node by node. Only Spile's dot stays lit, and grows into the
// white circle that turns the ground light. Times in seconds.
const T = {
  photoClose: 2.2,
  dot: 4.4,
  others: 7.2,
  links: 8.2,
  pulses: 9.4,
  stem: 13.2,
  tip: 15.0,
  hit: 16.2,
  grow: 21.0,
  end: 24,
};

const CX = 960;
const CY = 540;

type Node = { x: number; y: number };
const NODES: Node[] = [
  { x: 960, y: 540 }, // 0: Spile
  { x: 640, y: 420 },
  { x: 420, y: 560 },
  { x: 700, y: 700 },
  { x: 1220, y: 400 },
  { x: 1480, y: 520 },
  { x: 1260, y: 700 },
  { x: 900, y: 300 },
  { x: 1560, y: 760 },
  { x: 280, y: 380 },
];
const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [4, 5], [5, 6], [6, 0],
  [1, 7], [7, 4], [5, 8], [2, 9], [9, 1], [6, 8],
];
const BROKEN = 4; // edge [0,4]: the link the tree falls on

// Hops from the broken link, for the cascade.
const hops = (() => {
  const d = NODES.map(() => Infinity);
  const q = [4, 5]; // the far side goes dark first
  d[4] = 0;
  d[5] = 1;
  while (q.length) {
    const n = q.shift()!;
    for (const [a, b] of EDGES) {
      const m = a === n ? b : b === n ? a : -1;
      if (m >= 0 && d[m] === Infinity) {
        d[m] = d[n] + 1;
        q.push(m);
      }
    }
  }
  return d;
})();

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Photo closes into a circle, then into the dot.
  const close = interpolate(t, [T.photoClose, T.dot], [0, 1], { ...clamp, easing: ease });
  const radius = interpolate(close, [0, 0.7, 1], [1300, 160, 7]);
  const photoOp = interpolate(close, [0.6, 1], [1, 0], clamp);
  const zoom = interpolate(t, [0, T.dot], [1.08, 1.0], clamp);

  // The light: Spile's dot grows to fill the frame.
  const grow = interpolate(t, [T.grow, T.grow + 2.2], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const spileR = 7 + grow * 1400;

  return (
    <AbsoluteFill style={{ background: `${glow(0.6)}, ${P.night}`, fontFamily }}>
      {close < 1 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `circle(${radius}px at ${CX}px ${CY}px)`,
            opacity: photoOp,
          }}
        >
          <Img
            src={staticFile("private/spile.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "70% 42%",
              transform: `scale(${zoom})`,
              filter: `grayscale(${close})`,
            }}
          />
        </div>
      )}

      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <Network t={t} />
        <circle cx={CX} cy={CY} r={spileR} fill={grow > 0 ? P.mist : P.paper} opacity={t > T.dot - 0.3 ? 1 : 0} />
      </svg>

      <Phrase t={t} />
    </AbsoluteFill>
  );
};

const Network: React.FC<{ t: number }> = ({ t }) => {
  const hitAt = T.hit;
  const darkAt = (n: number) => hitAt + 0.5 + hops[n] * 0.45;

  const pos = (i: number) => NODES[i];
  const lit = (n: number) => (n === 0 ? 1 : interpolate(t, [darkAt(n), darkAt(n) + 0.4], [1, 0.12], clamp));

  // The tree: a short line at the middle of the link, tips onto it.
  const a = pos(0);
  const b = pos(4);
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const nx = -(b.y - a.y);
  const ny = b.x - a.x;
  const nl = Math.hypot(nx, ny);
  const base = { x: mx + (nx / nl) * 80, y: my + (ny / nl) * 80 };
  const stemLen = interpolate(t, [T.stem, T.stem + 1.2], [0, 96], { ...clamp, easing: ease });
  const tip = interpolate(t, [T.tip, T.hit], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const upAngle = -Math.PI / 2;
  const toLink = Math.atan2(my - base.y, mx - base.x);
  const ang = upAngle + (toLink - upAngle) * tip;
  const stemEnd = { x: base.x + Math.cos(ang) * stemLen, y: base.y + Math.sin(ang) * stemLen };
  const flash = interpolate(t, [T.hit, T.hit + 0.15, T.hit + 0.9], [0, 1, 0], clamp);
  const stemOp = interpolate(t, [T.hit + 1.5, T.hit + 2.5], [1, 0], clamp);

  return (
    <g>
      {EDGES.map(([i, j], k) => {
        const p = pos(i);
        const q = pos(j);
        const draw = interpolate(t, [T.links + k * 0.08, T.links + k * 0.08 + 0.9], [0, 1], { ...clamp, easing: ease });
        const len = Math.hypot(q.x - p.x, q.y - p.y);
        const fade = Math.min(lit(i), lit(j));
        if (k === BROKEN) {
          // breaks at the middle: the two halves pull apart and fade
          const gap = interpolate(t, [T.hit, T.hit + 0.8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
          const op = t < T.hit ? 1 : interpolate(t, [T.hit, T.hit + 1.2], [1, 0.12], clamp);
          const ux = (q.x - p.x) / len;
          const uy = (q.y - p.y) / len;
          const half = len / 2;
          return (
            <g key={k} opacity={op}>
              <line x1={p.x} y1={p.y} x2={p.x + ux * (half - gap * 40) * draw * 2} y2={p.y + uy * (half - gap * 40) * draw * 2} stroke={P.paper} strokeWidth={1.4} />
              {draw > 0.5 && (
                <line x1={q.x} y1={q.y} x2={q.x - ux * (half - gap * 40) * Math.min(1, (draw - 0.5) * 2)} y2={q.y - uy * (half - gap * 40) * Math.min(1, (draw - 0.5) * 2)} stroke={P.paper} strokeWidth={1.4} />
              )}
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
            opacity={0.55 * fade}
          />
        );
      })}

      {/* traffic: pulses running along the links until the region stops */}
      {EDGES.map(([i, j], k) => {
        const p = pos(i);
        const q = pos(j);
        const stopAt = k === BROKEN ? T.hit : Math.min(i === 0 ? Infinity : darkAt(i), j === 0 ? Infinity : darkAt(j));
        if (t < T.pulses || t > stopAt) return null;
        const u = ((t - T.pulses) * 0.45 + k * 0.137) % 1;
        const dir = k % 2 ? u : 1 - u;
        const on = interpolate(t, [T.pulses, T.pulses + 0.6], [0, 1], clamp);
        return <circle key={`p${k}`} cx={p.x + (q.x - p.x) * dir} cy={p.y + (q.y - p.y) * dir} r={3} fill={P.cyan} opacity={on} />;
      })}

      {NODES.map((n, i) => {
        if (i === 0) return null;
        const appear = interpolate(t, [T.others + i * 0.09, T.others + i * 0.09 + 0.6], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
        return <circle key={i} cx={n.x} cy={n.y} r={6 * appear} fill={P.paper} opacity={lit(i)} />;
      })}

      {/* the tree, and the moment it touches */}
      {t > T.stem && (
        <g opacity={stemOp}>
          <line x1={base.x} y1={base.y} x2={stemEnd.x} y2={stemEnd.y} stroke={P.paper} strokeWidth={2} strokeLinecap="round" />
          <circle cx={base.x} cy={base.y} r={3.5} fill={P.paper} />
        </g>
      )}
      <circle cx={mx} cy={my} r={10 + flash * 50} fill="none" stroke={P.paper} strokeWidth={2} opacity={flash} />
    </g>
  );
};

// One phrase at a time, revealed word by word, as in the reference.
const PHRASES: { at: number; until: number; text: string; light?: boolean }[] = [
  { at: 4.6, until: 7.0, text: "this is spile" },
  { at: 9.6, until: 12.6, text: "a region moves on a few lines" },
  { at: 13.4, until: 16.0, text: "it takes one tree" },
  { at: 17.4, until: 20.6, text: "to stop them all" },
  { at: 21.2, until: 24, text: "what if we knew which one?", light: true },
];

const Phrase: React.FC<{ t: number }> = ({ t }) => {
  const p = PHRASES.find((ph) => t >= ph.at && t < ph.until);
  if (!p) return null;
  const words = p.text.split(" ");
  const out = p.until >= T.end ? 1 : interpolate(t, [p.until - 0.5, p.until], [1, 0], clamp);
  const ink = p.light ? P.night : P.paper;
  return (
    <div
      style={{
        position: "absolute",
        top: 880,
        width: "100%",
        textAlign: "center",
        fontSize: 40,
        fontWeight: 300,
        letterSpacing: 0.4,
        opacity: out,
      }}
    >
      {words.map((wd, i) => {
        const on = interpolate(t, [p.at + i * 0.2, p.at + i * 0.2 + 0.5], [0, 1], clamp);
        return (
          <span key={i} style={{ color: ink, opacity: 0.2 + 0.8 * on }}>
            {wd}
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </div>
  );
};
