import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { P } from "../brand/palette";
import { Label, Phrases, prog } from "./lib";
import { EDGES, NODES } from "./Opening";

// Act 6, dark. Three arcs close into one ring, one per role in its accent:
// the plan (cyan), the request (violet), the work order (pink). The ring
// settles on Spile's dot, the network from the opening comes back lit, and
// the pulses run again.
export const TOGETHER_S = 25;

const C = { x: 960, y: 470 };
const R = 170;
const ARCS = [
  { col: P.cyan, label: "RISK MANAGER", at: 1.0 },
  { col: P.violet, label: "REGIONAL OPERATOR", at: 4.6 },
  { col: P.pink, label: "PROCUREMENT", at: 8.2 },
];

const arc = (r: number, a0: number, a1: number) => {
  const p = (a: number) => [C.x + Math.cos(a) * r, C.y + Math.sin(a) * r];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  return `M${x0},${y0} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1},${y1}`;
};

export const Together: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const shrink = prog(t, 14.6, 16.6);
  const net = prog(t, 15.4, 17.4);
  const ringR = R - (R - 26) * shrink;
  const ringC = { x: C.x + (NODES[0].x - C.x) * shrink, y: C.y + (NODES[0].y - C.y) * shrink };

  return (
    <AbsoluteFill style={{ background: P.night }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* the network, all running */}
        <g opacity={net}>
          {EDGES.map(([i, j], k) => (
            <line key={k} x1={NODES[i].x} y1={NODES[i].y} x2={NODES[j].x} y2={NODES[j].y} stroke={P.paper} strokeWidth={1.2} opacity={0.55} />
          ))}
          {EDGES.map(([i, j], k) => {
            const u = ((t - 15) * 0.45 + k * 0.137) % 1;
            const d = k % 2 ? u : 1 - u;
            const p = NODES[i];
            const q = NODES[j];
            return <circle key={`p${k}`} cx={p.x + (q.x - p.x) * d} cy={p.y + (q.y - p.y) * d} r={2.6} fill={P.paper} />;
          })}
          {NODES.map((n, i) => (i ? <circle key={i} cx={n.x} cy={n.y} r={6} fill={P.paper} /> : null))}
        </g>

        <g transform={`translate(${ringC.x - C.x}, ${ringC.y - C.y}) translate(${C.x}, ${C.y}) scale(${ringR / R}) translate(${-C.x}, ${-C.y})`}>
          {ARCS.map((a, i) => {
            const u = prog(t, a.at, a.at + 2.2);
            const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / 3 + 0.06;
            const a1 = a0 + ((2 * Math.PI) / 3 - 0.12) * u;
            if (u <= 0) return null;
            return <path key={i} d={arc(R, a0, a1)} fill="none" stroke={a.col} strokeWidth={10 * (R / ringR) * 0.6 + 2} strokeLinecap="round" />;
          })}
        </g>
        <circle cx={ringC.x} cy={ringC.y} r={7} fill={P.paper} opacity={prog(t, 0.4, 1.2)} />

        {ARCS.map((a, i) => {
          const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 3 + Math.PI / 3;
          return (
            <Label
              key={a.label}
              x={C.x + Math.cos(ang) * (R + 90)}
              y={C.y + Math.sin(ang) * (R + 70) + 6}
              text={a.label}
              fill={a.col}
              op={prog(t, a.at + 0.4, a.at + 1.4) * (1 - shrink)}
              size={15}
            />
          );
        })}
      </svg>

      <Phrases
        t={t}
        ink={P.paper}
        lines={[
          { at: 1.2, until: 4.4, text: "the risk manager saves a plan" },
          { at: 4.8, until: 8.0, text: "the operator asks for the cut" },
          { at: 8.4, until: 11.6, text: "procurement sends the work order" },
          { at: 12.0, until: 15.0, text: "one pin. three roles." },
          { at: 16.4, until: 20.6, text: "and the region keeps moving" },
          { at: 21.0, until: 25, text: "free data. any municipality." },
        ]}
      />
    </AbsoluteFill>
  );
};
