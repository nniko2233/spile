// Spile as a line drawing: a small black mixed-breed dog, pricked ears, seen
// from the side, facing right. Units are px at scale 1, origin on the ground
// under the hips. `pose(phase)` returns the strokes for one moment of a trot;
// phase runs 0..1 per stride.

export type Pt = [number, number];
export type Stroke = { pts: Pt[]; far?: boolean };

const TAU = Math.PI * 2;

// Two-bone leg by inverse kinematics: from the joint at `top` to the paw at
// `paw`, the middle joint bent towards `dir` (+1 forward, -1 back).
const leg = (top: Pt, paw: Pt, l1: number, l2: number, dir: number): Pt[] => {
  const dx = paw[0] - top[0];
  const dy = paw[1] - top[1];
  const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01);
  const a = Math.atan2(dy, dx);
  const cos = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d);
  const b = Math.acos(Math.max(-1, Math.min(1, cos)));
  const ang = a - dir * b;
  const mid: Pt = [top[0] + Math.cos(ang) * l1, top[1] + Math.sin(ang) * l1];
  const end: Pt = [top[0] + (dx / Math.hypot(dx, dy || 1e-6)) * d, top[1] + (dy / Math.hypot(dx, dy || 1e-6)) * d];
  return [top, mid, end, [end[0] + 8, end[1]]];
};

// Where a paw is during a stride: on the ground sliding back for 60% of it,
// then lifted and carried forward.
const STRIDE = 34;
const pawAt = (p: number, baseX: number, walking: number): Pt => {
  const t = ((p % 1) + 1) % 1;
  if (t < 0.6) {
    const f = t / 0.6;
    return [baseX + STRIDE * (0.5 - f) * walking, 0];
  }
  const f = (t - 0.6) / 0.4;
  return [baseX + STRIDE * (f - 0.5) * walking, -Math.sin(f * Math.PI) * 12 * walking];
};

export const pose = (phase: number, walking = 1): Stroke[] => {
  const bob = Math.sin(phase * TAU * 2) * 2.2 * walking;
  const hip: Pt = [0, -62 + bob];
  const shoulder: Pt = [92, -66 + bob];
  const w = walking;

  const legStroke = (top: Pt, off: number, front: boolean, far: boolean): Stroke => ({
    pts: leg(top, pawAt(phase + off, top[0] + (front ? 4 : -2), w), front ? 26 : 28, front ? 30 : 28, front ? -1 : 1),
    far,
  });

  const tailWag = Math.sin(phase * TAU * 2) * 0.25;
  const tail: Pt[] = [
    [hip[0] - 4, hip[1] - 4],
    [hip[0] - 22, hip[1] - 22 + tailWag * 10],
    [hip[0] - 30 + tailWag * 12, hip[1] - 44],
  ];

  const head = (x: number, y: number): Pt => [shoulder[0] + x, shoulder[1] + y + bob * 0.3];

  return [
    // far legs first (drawn dimmer), trot pairs diagonal
    legStroke([shoulder[0] - 4, shoulder[1] + 10], 0.5, true, true),
    legStroke([hip[0] + 4, hip[1] + 8], 0.0, false, true),
    // back and belly
    {
      pts: [
        [hip[0] - 4, hip[1] - 2],
        [hip[0] + 30, hip[1] - 8],
        [shoulder[0] - 20, shoulder[1] - 6],
        [shoulder[0], shoulder[1] - 4],
      ],
    },
    {
      pts: [
        [hip[0] + 6, hip[1] + 16],
        [hip[0] + 40, hip[1] + 20],
        [shoulder[0] - 6, shoulder[1] + 22],
      ],
    },
    // neck, head, ears
    {
      pts: [
        [shoulder[0], shoulder[1] - 4],
        head(16, -26),
        head(26, -34),
        head(44, -30),
        head(58, -22),
        head(44, -14),
        head(30, -10),
        [shoulder[0] + 10, shoulder[1] + 16],
        [shoulder[0] - 6, shoulder[1] + 22],
      ],
    },
    { pts: [head(22, -33), head(20, -58), head(33, -36)] },
    { pts: [head(30, -35), head(36, -54), head(40, -33)], far: true },
    { pts: tail },
    // near legs
    legStroke([shoulder[0], shoulder[1] + 12], 0.0, true, false),
    legStroke([hip[0], hip[1] + 10], 0.5, false, false),
  ];
};

// The joints, drawn as dots: the reference film's nodes.
export const joints = (strokes: Stroke[]): Pt[] =>
  strokes.flatMap((s) => [s.pts[0], s.pts[s.pts.length - 1]]);

// Evenly spaced points along all strokes, for the outline-to-dog morph.
export const sample = (strokes: Stroke[], n: number): Pt[] => {
  const segs: { a: Pt; b: Pt; len: number }[] = [];
  for (const s of strokes) {
    for (let i = 1; i < s.pts.length; i++) {
      const a = s.pts[i - 1];
      const b = s.pts[i];
      segs.push({ a, b, len: Math.hypot(b[0] - a[0], b[1] - a[1]) });
    }
  }
  const total = segs.reduce((t, s) => t + s.len, 0);
  const out: Pt[] = [];
  for (let k = 0; k < n; k++) {
    let d = (k / n) * total;
    for (const s of segs) {
      if (d <= s.len) {
        const f = s.len ? d / s.len : 0;
        out.push([s.a[0] + (s.b[0] - s.a[0]) * f, s.a[1] + (s.b[1] - s.a[1]) * f]);
        break;
      }
      d -= s.len;
    }
  }
  return out;
};

export const toPath = (pts: Pt[]) =>
  "M" + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L");
