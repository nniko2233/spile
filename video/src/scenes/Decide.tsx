import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { P } from "../brand/palette";
import { clamp, INK, Label, LIGHT, lerp, Phrases, prog, rnd } from "./lib";

// Act 5, light, ending dark. Four plans as lines that share one axis: what
// the plan costs a year grows to the left, the risk it leaves grows to the
// right. The acceptable level stands as one bright vertical line. Two plans
// leave too much risk, one costs more than it needs to, one clears the line
// for the least. Then the red of the hillside turns green, most of the forest
// is left as it is, and a dark circle closes the light act.
// Numbers: the 50 ha reference scenario (PROJECT.md, screen 7).
export const DECIDE_S = 30;

const AXIS = 900;
const K = 17; // px per k€/yr
const ROWS = [
  { name: "NO ACTION", cost: 0, risk: 45, total: 45 },
  { name: "MINIMUM", cost: 9, risk: 26, total: 35 },
  { name: "OPTIMIZED", cost: 18, risk: 12, total: 30 },
  { name: "MAXIMUM", cost: 37, risk: 6, total: 43 },
];
const THRESHOLD = 15;
const Y0 = 250;
const DY = 120;

export const Decide: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const threshold = prog(t, 0.4, 1.8, Easing.out(Easing.cubic));
  const sides = prog(t, 4.8, 6.0);
  const fail = prog(t, 8.6, 9.6);
  const dear = prog(t, 12.2, 13.2);
  const best = prog(t, 15.6, 16.8);
  const toField = prog(t, 20.0, 21.6);
  const green = prog(t, 22.0, 24.4);
  const dark = prog(t, 27.4, 30, Easing.in(Easing.cubic));

  const field = Array.from({ length: 240 }, (_, i) => ({
    x: 360 + (i % 30) * 41 + (Math.floor(i / 30) % 2) * 20,
    y: 260 + Math.floor(i / 30) * 52,
    red: rnd(i + 70) < 0.18,
    r: 3 + rnd(i + 80) * 5,
  }));

  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g opacity={1 - toField}>
          {ROWS.map((r, i) => {
            const y = Y0 + i * DY;
            const grow = prog(t, 1.6 + i * 0.35, 3.2 + i * 0.35);
            const isFail = r.risk > THRESHOLD;
            const isDear = r.name === "MAXIMUM";
            const isBest = r.name === "OPTIMIZED";
            const op = isFail ? 1 - fail * 0.7 : isDear ? 1 - dear * 0.55 : 1;
            const riskCol = isBest ? interpolate(best, [0, 1], [0, 1]) : 0;
            return (
              <g key={r.name} opacity={op}>
                <line x1={AXIS} x2={AXIS - r.cost * K * grow} y1={y} y2={y} stroke={INK} strokeWidth={10} strokeLinecap="round" opacity={0.25 + 0.75 * sides} />
                <line x1={AXIS} x2={AXIS + r.risk * K * grow} y1={y} y2={y} stroke={riskCol > 0.5 ? P.green : P.red} strokeWidth={10} strokeLinecap="round" />
                <Label x={AXIS - 37 * K - 40} y={y + 6} text={r.name} fill={INK} anchor="end" op={grow} />
                <Label x={AXIS + 45 * K + 40} y={y + 6} text={`${r.total} K€/YR`} fill={INK} anchor="start" op={grow * (isBest ? 1 : 0.7)} size={isBest ? 20 : 16} />
                {isFail && <Label x={AXIS + r.risk * K + 20} y={y - 16} text="TOO MUCH RISK" fill={INK} anchor="start" op={fail} size={12} />}
                {isDear && <Label x={AXIS + r.risk * K + 20} y={y - 16} text="DEARER" fill={INK} anchor="start" op={dear} size={12} />}
              </g>
            );
          })}
          <Label x={AXIS - 20} y={Y0 - 70} text="← COST A YEAR" fill={INK} anchor="end" op={sides} size={13} />
          <Label x={AXIS + 20} y={Y0 - 70} text="RISK LEFT →" fill={INK} anchor="start" op={sides} size={13} />
          <line x1={AXIS} x2={AXIS} y1={Y0 - 50} y2={Y0 + 3 * DY + 40} stroke={INK} strokeWidth={1} opacity={0.3 * sides} />

          {/* the acceptable level, now standing upright */}
          <line
            x1={AXIS + THRESHOLD * K}
            x2={AXIS + THRESHOLD * K}
            y1={lerp(Y0 + 1.5 * DY, Y0 - 60, threshold)}
            y2={lerp(Y0 + 1.5 * DY, Y0 + 3 * DY + 60, threshold)}
            stroke={P.night}
            strokeWidth={4}
          />
          <Label x={AXIS + THRESHOLD * K} y={Y0 + 3 * DY + 92} text="ACCEPTABLE · 15" fill={INK} op={threshold} size={14} />
        </g>

        {/* the hillside: red turns green where the plan acts; the rest is left alone */}
        <g opacity={toField}>
          {field.map((f, i) => {
            const turned = f.red ? green : 0;
            const col = f.red ? (turned > 0.5 ? P.green : P.red) : INK;
            return <circle key={i} cx={f.x} cy={f.y} r={f.r} fill={col} opacity={f.red ? 1 : 0.22} />;
          })}
        </g>

        <circle cx={960} cy={540} r={dark * 1300} fill={P.night} />
      </svg>

      <Phrases
        t={t}
        ink={INK}
        lines={[
          { at: 1.6, until: 4.6, text: "four ways to act" },
          { at: 5.0, until: 8.4, text: "what each one costs, and the risk it leaves" },
          { at: 8.8, until: 12.0, text: "two leave too much" },
          { at: 12.4, until: 15.4, text: "one costs more than it has to" },
          { at: 15.8, until: 19.8, text: "one clears the line for the least: 30 k€ a year" },
          { at: 20.2, until: 23.8, text: "the red turns green" },
          { at: 24.2, until: 27.4, text: "and the rest of the forest stays" },
        ]}
      />
    </AbsoluteFill>
  );
};

void clamp;
