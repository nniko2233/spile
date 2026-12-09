import { AbsoluteFill } from "remotion";
import { P } from "../brand/palette";
import { joints, pose, toPath } from "./dog";

// Development sheet: four moments of the trot, for checking the drawing.
export const DogSheet: React.FC = () => (
  <AbsoluteFill style={{ background: P.night }}>
    <svg width={1920} height={1080}>
      {[0, 0.25, 0.5, 0.75].map((ph, i) => {
        const s = pose(ph);
        return (
          <g key={ph} transform={`translate(${260 + i * 440}, 700) scale(2.4)`}>
            <line x1={-60} x2={150} y1={0} y2={0} stroke={P.dim} strokeWidth={0.5} />
            {s.map((st, k) => (
              <path key={k} d={toPath(st.pts)} fill="none" stroke={P.paper}
                strokeOpacity={st.far ? 0.45 : 1} strokeWidth={1.4}
                strokeLinejoin="round" strokeLinecap="round" />
            ))}
            {joints(s).map(([x, y], k) => <circle key={k} cx={x} cy={y} r={1.6} fill={P.paper} />)}
          </g>
        );
      })}
    </svg>
  </AbsoluteFill>
);
