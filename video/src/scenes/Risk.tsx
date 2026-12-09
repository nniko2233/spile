import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { P } from "../brand/palette";
import { INK, Label, LIGHT, lerp, Phrases, prog, rnd } from "./lib";

// Act 3, light. The cloud of 146 from Measure spreads out: sideways by how
// likely each tree is to fall, upwards by what it would stop. The plane gets
// a faint 4 x 4 grid and every dot takes its colour: the first colour of the
// film, and it means risk. Then the same question for the whole territory:
// 443 zones, 196 of them red.
export const RISK_S = 28;

const PLANE = { x0: 560, x1: 1360, y0: 140, y1: 780 }; // y0 = high consequence

const colourOf = (l: number, c: number) => {
  const r = l * c;
  return r >= 0.45 ? P.red : r >= 0.2 ? P.amber : P.green;
};

export const Risk: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const byL = prog(t, 1.0, 3.6);
  const byC = prog(t, 5.0, 7.6);
  const axes = prog(t, 1.0, 2.2);
  const grid = prog(t, 9.0, 10.4);
  const colour = prog(t, 10.4, 12.4);
  const territory = prog(t, 15.0, 18.4);
  const sift = prog(t, 21.0, 22.6);

  const dots = Array.from({ length: 146 }, (_, i) => {
    const a = rnd(i + 7) * Math.PI * 2;
    const r = Math.sqrt(rnd(i + 13)) * 150;
    const start = { x: 960 + Math.cos(a) * r * 1.5, y: 560 + Math.sin(a) * r * 0.75 };
    const l = Math.pow(rnd(i + 200), 0.7);
    const c = Math.pow(rnd(i + 300), 1.1);
    return { start, l, c, size: 2 + rnd(i + 3) * 4 };
  });

  // The territory: the 14 km block as a field of cells; 443 zones among them.
  const COLS = 48;
  const ROWS = 22;
  const cells = Array.from({ length: COLS * ROWS }, (_, i) => {
    const cx = i % COLS;
    const cy = Math.floor(i / COLS);
    const x = 300 + cx * 28 + (cy % 2) * 14;
    const y = 220 + cy * 26;
    const v = rnd(i + 999);
    const cls = v < 0.093 ? "red" : v < 0.233 ? "amber" : v < 0.42 ? "green" : "none";
    return { x, y, cls };
  });

  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g opacity={1 - territory}>
          {/* axes */}
          <line x1={PLANE.x0} x2={PLANE.x0 + (PLANE.x1 - PLANE.x0) * axes} y1={PLANE.y1} y2={PLANE.y1} stroke={INK} strokeWidth={1.2} opacity={byL} />
          <Label x={PLANE.x1} y={PLANE.y1 + 34} text="LIKELIHOOD" fill={INK} anchor="end" op={byL} />
          <line x1={PLANE.x0} x2={PLANE.x0} y1={PLANE.y1} y2={PLANE.y1 - (PLANE.y1 - PLANE.y0) * byC} stroke={INK} strokeWidth={1.2} opacity={byC} />
          <Label x={PLANE.x0 - 18} y={PLANE.y0 + 6} text="CONSEQUENCE" fill={INK} anchor="end" op={byC} />

          {/* the 4 x 4 matrix */}
          {[1, 2, 3].map((k) => (
            <g key={k} opacity={grid * 0.35}>
              <line x1={lerp(PLANE.x0, PLANE.x1, k / 4)} x2={lerp(PLANE.x0, PLANE.x1, k / 4)} y1={PLANE.y0} y2={PLANE.y1} stroke={INK} strokeWidth={0.8} />
              <line y1={lerp(PLANE.y0, PLANE.y1, k / 4)} y2={lerp(PLANE.y0, PLANE.y1, k / 4)} x1={PLANE.x0} x2={PLANE.x1} stroke={INK} strokeWidth={0.8} />
            </g>
          ))}

          {dots.map((d, i) => {
            const x = lerp(d.start.x, lerp(PLANE.x0 + 20, PLANE.x1 - 20, d.l), byL);
            const yMid = lerp(d.start.y, (PLANE.y0 + PLANE.y1) / 2 + (rnd(i + 40) - 0.5) * 120, byL);
            const y = lerp(yMid, lerp(PLANE.y1 - 20, PLANE.y0 + 20, d.c), byC);
            const col = colourOf(d.l, d.c);
            return <circle key={i} cx={x} cy={y} r={d.size} fill={colour > 0 ? col : INK} opacity={colour > 0 ? 0.35 + 0.65 * colour : 1} />;
          })}
        </g>

        <g opacity={territory}>
          {cells.map((c, i) => {
            if (c.cls === "none") return <circle key={i} cx={c.x} cy={c.y} r={1.6} fill={INK} opacity={0.18} />;
            const col = c.cls === "red" ? P.red : c.cls === "amber" ? P.amber : P.green;
            const dim = c.cls === "red" ? 1 : 1 - sift * 0.75;
            const appear = prog(t, 15.4 + rnd(i) * 2.6, 16.2 + rnd(i) * 2.6);
            return <circle key={i} cx={c.x} cy={c.y} r={(c.cls === "red" ? 6 : 4.5) * appear} fill={col} opacity={dim} />;
          })}
          <Label x={300} y={190} text="VERBANIA · 14 KM" fill={INK} anchor="start" op={territory * 0.7} />
        </g>
      </svg>

      <Phrases
        t={t}
        ink={INK}
        lines={[
          { at: 0.8, until: 4.4, text: "how likely is it to fall?" },
          { at: 4.8, until: 8.6, text: "and what would it stop: a road, a railway, a village" },
          { at: 9.0, until: 14.4, text: "risk = likelihood × consequence" },
          { at: 15.0, until: 20.6, text: "the same question, for a whole territory" },
          { at: 21.0, until: 24.6, text: "443 zones. 196 red." },
          { at: 24.8, until: 28, text: "and none of it yet has a price" },
        ]}
      />
    </AbsoluteFill>
  );
};
