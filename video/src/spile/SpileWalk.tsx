import { getLength, getPointAtLength } from "@remotion/paths";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily, monoFamily } from "../brand/fonts";
import { glow, P } from "../brand/palette";
import { joints, pose, Pt, sample, toPath } from "./dog";
import { SPILE_OUTLINE, SPILE_VIEWBOX } from "./outline";

// Trial: the lying outline from the photo breaks into dots, the dots gather
// into Spile standing, and he trots off across a road, a railway and under
// the power lines. Times in seconds.
const T = {
  dotsStart: 0.6,
  gatherStart: 1.2,
  gatherEnd: 3.0,
  linesIn: 2.7,
  walkStart: 3.6,
  walkFull: 4.6,
  end: 15,
};

const N = 90; // dots in the morph
const SCALE = 2.3; // dog drawing scale
const DOG_X = 700; // dog stays here on screen, the world moves
const GROUND = 760;
const SPEED = 190; // world px per second at full trot

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Points along the photo outline, mapped onto the screen around the dog.
const outlineLen = getLength(SPILE_OUTLINE);
const outlinePts: Pt[] = Array.from({ length: N }, (_, i) => {
  const p = getPointAtLength(SPILE_OUTLINE, (i / N) * outlineLen) ?? { x: 0, y: 0 };
  const s = 0.24;
  return [
    DOG_X + 70 + (p.x - SPILE_VIEWBOX.w * 0.5) * s,
    GROUND - 150 + (p.y - SPILE_VIEWBOX.h * 0.62) * s,
  ];
});

const byAngle = (pts: Pt[]) => {
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
  const cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  return [...pts].sort(
    (a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx),
  );
};

const toScreen = ([x, y]: Pt): Pt => [DOG_X + x * SCALE, GROUND + y * SCALE];

const from = byAngle(outlinePts);
const to = byAngle(sample(pose(0, 0), N).map(toScreen));

// Distance walked by time t, easing in from a standstill.
const walked = (t: number) => {
  if (t < T.walkStart) return 0;
  const ramp = T.walkFull - T.walkStart;
  if (t < T.walkFull) {
    const u = (t - T.walkStart) / ramp;
    return SPEED * ramp * (u * u) / 2;
  }
  return SPEED * ramp / 2 + SPEED * (t - T.walkFull);
};

export const SpileWalk: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const w = interpolate(t, [T.walkStart, T.walkFull], [0, 1], clamp);
  const x = walked(t);
  const phase = x / SCALE / (2 * 34); // one full stride moves the body two paw-slides
  const strokes = pose(phase, w);

  const outlineOp = interpolate(t, [0, T.dotsStart, T.gatherStart], [1, 1, 0], clamp);
  const dotsOp = interpolate(t, [T.dotsStart, T.gatherStart, T.linesIn, T.walkStart], [0, 1, 1, 0], clamp);
  const lines = interpolate(t, [T.linesIn, T.walkStart], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: `${glow(0.8)}, ${P.night}`, fontFamily }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <World x={x} t={t} />

        {/* the lying outline, as at the end of the photo trial */}
        <path
          d={toPath(outlinePts) + " Z"}
          fill="none"
          stroke={P.paper}
          strokeWidth={2}
          strokeLinejoin="round"
          opacity={outlineOp}
        />

        {/* dots travelling from the outline to the standing dog */}
        {from.map((a, i) => {
          const b = to[i];
          const delay = (i % 9) * 0.05;
          const u = interpolate(t, [T.gatherStart + delay, T.gatherEnd + delay], [0, 1], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          });
          const arc = Math.sin(u * Math.PI) * (20 + (i % 5) * 12);
          return (
            <circle
              key={i}
              cx={a[0] + (b[0] - a[0]) * u}
              cy={a[1] + (b[1] - a[1]) * u - arc}
              r={2.6}
              fill={P.paper}
              opacity={dotsOp}
            />
          );
        })}

        {/* Spile */}
        <g transform={`translate(${DOG_X}, ${GROUND}) scale(${SCALE})`} opacity={lines}>
          {strokes.map((s, k) => (
            <path
              key={k}
              d={toPath(s.pts)}
              fill="none"
              stroke={P.paper}
              strokeOpacity={s.far ? 0.45 : 1}
              strokeWidth={1.5}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}
          {joints(strokes).map(([jx, jy], k) => (
            <circle key={k} cx={jx} cy={jy} r={1.5} fill={P.paper} />
          ))}
        </g>
      </svg>

      <Phrase t={t} />
    </AbsoluteFill>
  );
};

// The world the dog walks through, in world x (scrolls left as he walks).
const World: React.FC<{ x: number; t: number }> = ({ x, t }) => {
  const sx = (wx: number) => wx - x;
  const groundOp = interpolate(t, [T.linesIn, T.walkStart], [0, 1], clamp);

  const ROAD: [number, number] = [1200, 1700];
  const RAIL: [number, number] = [2000, 2550];
  const PYLONS = [2800, 3350, 3900];

  const label = (wx: number, text: string) => (
    <text
      x={sx(wx)}
      y={GROUND + 56}
      fill={P.dim}
      fontFamily={monoFamily}
      fontSize={18}
      letterSpacing={5}
      textAnchor="middle"
    >
      {text}
    </text>
  );

  const ties = [];
  for (let wx = RAIL[0]; wx <= RAIL[1]; wx += 26) {
    ties.push(<line key={wx} x1={sx(wx)} x2={sx(wx)} y1={GROUND + 2} y2={GROUND + 12} stroke={P.dim} strokeWidth={3} />);
  }

  // a car crossing the road towards the camera, then a train on the rail
  const car = interpolate(t, [5.2, 7.2], [-1, 1], clamp);
  const train = interpolate(t, [8.2, 10.4], [-400, 2600], clamp);

  return (
    <g opacity={groundOp}>
      <line x1={0} x2={1920} y1={GROUND} y2={GROUND} stroke={P.dim} strokeWidth={1.5} />

      {/* road: the ground thickens, a dashed centre line */}
      <line x1={sx(ROAD[0])} x2={sx(ROAD[1])} y1={GROUND + 4} y2={GROUND + 4} stroke={P.paper} strokeWidth={6} opacity={0.6} />
      <line
        x1={sx(ROAD[0] + 20)}
        x2={sx(ROAD[1] - 20)}
        y1={GROUND + 22}
        y2={GROUND + 22}
        stroke={P.dim}
        strokeWidth={2}
        strokeDasharray="22 18"
      />
      {car > -1 && car < 1 && (
        <circle cx={sx(ROAD[0] + 250)} cy={GROUND - 4} r={6 + 26 * (1 - Math.abs(car))} fill="none" stroke={P.paper} strokeWidth={2} opacity={1 - Math.abs(car)} />
      )}
      {label((ROAD[0] + ROAD[1]) / 2, "ROAD")}

      {/* rail: ties under the line, a train passing behind */}
      {ties}
      {train > -400 && train < 2600 && (
        <g transform={`translate(${sx(RAIL[0]) - 1200 + train}, ${GROUND - 64})`}>
          {[0, 1, 2].map((c) => (
            <rect key={c} x={c * 230} y={0} width={220} height={52} rx={14} fill="none" stroke={P.violet} strokeWidth={2} opacity={0.55} />
          ))}
        </g>
      )}
      {label((RAIL[0] + RAIL[1]) / 2, "RAIL")}

      {/* grid: pylons and sagging wires */}
      {PYLONS.map((wx) => (
        <g key={wx}>
          <line x1={sx(wx)} x2={sx(wx)} y1={GROUND} y2={GROUND - 360} stroke={P.paper} strokeWidth={2} />
          <line x1={sx(wx) - 50} x2={sx(wx) + 50} y1={GROUND - 330} y2={GROUND - 330} stroke={P.paper} strokeWidth={2} />
          <circle cx={sx(wx) - 50} cy={GROUND - 330} r={4} fill={P.paper} />
          <circle cx={sx(wx) + 50} cy={GROUND - 330} r={4} fill={P.paper} />
        </g>
      ))}
      {PYLONS.slice(0, -1).map((wx, i) => {
        const a = sx(wx);
        const b = sx(PYLONS[i + 1]);
        const m = (a + b) / 2;
        return [-50, 50].map((o) => (
          <path
            key={`${wx}${o}`}
            d={`M${a + o},${GROUND - 330} Q${m + o},${GROUND - 270} ${b + o},${GROUND - 330}`}
            fill="none"
            stroke={P.cyan}
            strokeWidth={1.6}
            opacity={0.85}
          />
        ));
      })}
      {/* one tree by the line: the story to come */}
      <g transform={`translate(${sx(3560)}, ${GROUND})`}>
        <line x1={0} x2={0} y1={0} y2={-250} stroke={P.paper} strokeWidth={2} />
        {Array.from({ length: 26 }, (_, i) => {
          const a = (i / 26) * Math.PI * 2;
          const r = 30 + ((i * 37) % 40);
          return <circle key={i} cx={Math.cos(a) * r * 0.9} cy={-250 + Math.sin(a) * r * 0.7} r={3 + (i % 4)} fill={P.paper} opacity={0.7} />;
        })}
      </g>
      {label((PYLONS[0] + PYLONS[2]) / 2, "GRID")}
    </g>
  );
};

// One phrase at a time, revealed word by word, as in the reference.
const PHRASES: { at: number; until: number; text: string }[] = [
  { at: 0.3, until: 3.4, text: "this is spile" },
  { at: 4.8, until: 7.6, text: "every day, a road" },
  { at: 8.0, until: 10.8, text: "a railway" },
  { at: 11.2, until: 14.6, text: "and the lines that keep them running" },
];

const Phrase: React.FC<{ t: number }> = ({ t }) => {
  const p = PHRASES.find((ph) => t >= ph.at && t < ph.until);
  if (!p) return null;
  const words = p.text.split(" ");
  const out = interpolate(t, [p.until - 0.5, p.until], [1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        top: 250,
        width: "100%",
        textAlign: "center",
        fontSize: 44,
        fontWeight: 300,
        letterSpacing: 0.5,
        opacity: out,
      }}
    >
      {words.map((wd, i) => {
        const on = interpolate(t, [p.at + i * 0.22, p.at + i * 0.22 + 0.5], [0, 1], clamp);
        return (
          <span key={i} style={{ color: on > 0.99 ? P.paper : P.dim, opacity: 0.25 + 0.75 * on }}>
            {wd}
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </div>
  );
};
