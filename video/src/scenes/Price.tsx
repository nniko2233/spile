import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { P } from "../brand/palette";
import { INK, Label, LIGHT, lerp, Phrases, prog, rnd } from "./lib";

// Act 4, light. The red zones fall into a heap, the reference's "abundance":
// the heap is the yearly cost of the risk. A larger circle drops for a single
// fire. Then one bright line comes down across the heap: the level of risk we
// accept. Everything above it is what a plan must remove.
export const PRICE_S = 26;

const BASE_Y = 720;
const HEAP_W = 900;
export const HEAP_H = 420; // 45 k€/yr
export const LINE_Y = BASE_Y - HEAP_H / 3; // 15 k€/yr, a third of the heap

export const heap = Array.from({ length: 130 }, (_, i) => {
  const x = (rnd(i + 11) - 0.5) * HEAP_W;
  const prof = HEAP_H * (1 - Math.pow((2 * x) / HEAP_W, 2));
  const r = 6 + Math.pow(rnd(i + 21), 3) * 34 * (1 - Math.abs(x) / HEAP_W);
  const y = BASE_Y - r - rnd(i + 31) * Math.max(0, prof - 2 * r);
  return { x: 960 + x, y, r };
});

export const Price: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fire = prog(t, 9.0, 10.2, Easing.in(Easing.quad));
  const fireOut = prog(t, 12.6, 13.6);
  const line = prog(t, 14.6, 16.0, Easing.out(Easing.cubic));
  const above = prog(t, 19.0, 20.2);

  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={420} x2={1500} y1={BASE_Y} y2={BASE_Y} stroke={INK} strokeWidth={1} opacity={0.3} />
        {heap.map((c, i) => {
          const start = 0.6 + (i / heap.length) * 4.2;
          const u = prog(t, start, start + 0.9, Easing.out(Easing.bounce));
          const y = lerp(-80, c.y, u);
          const isAbove = c.y + c.r < LINE_Y;
          const col = isAbove ? lerp(0, 1, above) : 0;
          return (
            <circle
              key={i}
              cx={c.x}
              cy={y}
              r={c.r}
              fill={col > 0 ? P.red : INK}
              opacity={u > 0 ? (isAbove ? 1 : 1 - above * 0.55) : 0}
            />
          );
        })}

        {/* a single fire */}
        <circle
          cx={1360}
          cy={lerp(-200, BASE_Y - 120, fire)}
          r={120}
          fill="none"
          stroke={P.red}
          strokeWidth={3}
          opacity={(fire > 0 ? 1 : 0) * (1 - fireOut)}
        />

        {/* the acceptable level */}
        <line x1={lerp(960, 300, line)} x2={lerp(960, 1620, line)} y1={LINE_Y} y2={LINE_Y} stroke={P.night} strokeWidth={4} opacity={line} />
        <Label x={1620} y={LINE_Y - 18} text="ACCEPTABLE · 15 K€/YR" fill={INK} anchor="end" op={line} />
        <Label x={300} y={BASE_Y - HEAP_H - 20} text="RISK · 45 K€/YR" fill={INK} anchor="start" op={prog(t, 5.0, 6.0)} />
      </svg>

      <Phrases
        t={t}
        ink={INK}
        lines={[
          { at: 0.8, until: 4.6, text: "risk has a price" },
          { at: 5.0, until: 8.6, text: "on one 50 ha hillside: 45 k€ a year, if nothing is done" },
          { at: 9.0, until: 13.6, text: "450 k€ for a single fire" },
          { at: 14.4, until: 18.6, text: "and a level of risk we can accept" },
          { at: 19.0, until: 22.6, text: "everything above it, a plan must remove" },
          { at: 22.8, until: 26, text: "the question is how, and for how much" },
        ]}
      />
    </AbsoluteFill>
  );
};
