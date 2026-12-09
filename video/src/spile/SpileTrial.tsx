import { evolvePath } from "@remotion/paths";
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
import { SPILE_OUTLINE, SPILE_VIEWBOX } from "./outline";

// Trial for the opening: Spile's photo fills the screen, a white line traces
// her outline while the camera pulls back, the photo dissolves into the misty
// backdrop, and the line stays. Then the name. Timings in seconds.
const T = {
  pullStart: 1.2,
  pullEnd: 6.5,
  drawStart: 2.0,
  drawEnd: 6.0,
  photoOutStart: 5.0,
  photoOutEnd: 7.5,
  wordStart: 7.8,
  acronymStart: 9.0,
  eStart: 10.6,
};

const BACKDROP = "#9ba198";
const MIST = "#b4b9b0";
const WHITE = "#f4f5f1";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const SpileTrial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  // Camera: from a full-screen crop on the face to the whole dog in frame.
  const pull = interpolate(t, [T.pullStart, T.pullEnd], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const cover = width / SPILE_VIEWBOX.w; // photo fills the width
  const contain = (height / SPILE_VIEWBOX.h) * 0.88;
  const scale = interpolate(pull, [0, 1], [cover, contain]);
  const fx = interpolate(pull, [0, 1], [820, 180]); // focus point, photo px
  const fy = interpolate(pull, [0, 1], [700, 990]);
  const tx = width / 2 - fx * scale;
  const ty = height / 2 - fy * scale;

  const draw = interpolate(t, [T.drawStart, T.drawEnd], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.quad),
  });
  const { strokeDasharray, strokeDashoffset } = evolvePath(draw, SPILE_OUTLINE);

  const photo = interpolate(t, [T.photoOutStart, T.photoOutEnd], [1, 0], clamp);
  const grey = interpolate(t, [T.drawStart, T.photoOutStart], [0, 0.85], clamp);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 50%, ${MIST}, ${BACKDROP} 70%)`,
        fontFamily,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: SPILE_VIEWBOX.w,
          height: SPILE_VIEWBOX.h,
          transformOrigin: "0 0",
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
        }}
      >
        <Img
          src={staticFile("private/spile.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            opacity: photo,
            maskImage: `radial-gradient(ellipse 75% 70% at 55% 55%, black ${60 + 40 * (1 - pull)}%, transparent 100%)`,
            filter: `grayscale(${grey}) brightness(${1 - grey * 0.25})`,
          }}
        />
        <svg
          viewBox={`0 0 ${SPILE_VIEWBOX.w} ${SPILE_VIEWBOX.h}`}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          <path
            d={SPILE_OUTLINE}
            fill="none"
            stroke={WHITE}
            strokeWidth={3.2 / scale}
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
      </div>

      <Name t={t} />
    </AbsoluteFill>
  );
};

const Name: React.FC<{ t: number }> = ({ t }) => {
  const word = interpolate(t, [T.wordStart, T.wordStart + 0.8], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const acr = interpolate(t, [T.acronymStart, T.acronymStart + 0.8], [0, 1], clamp);
  const e = interpolate(t, [T.eStart, T.eStart + 0.5], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(2)),
  });

  const words: [string, string][] = [
    ["S", "ecure"],
    ["P", "rogramming"],
    ["I", "n"],
    ["L", "and"],
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 150,
        bottom: 150,
        color: WHITE,
      }}
    >
      <div
        style={{
          fontSize: 140,
          fontWeight: 500,
          letterSpacing: 14,
          opacity: word,
          transform: `translateY(${(1 - word) * 24}px)`,
        }}
      >
        SPILE
      </div>
      <div style={{ fontSize: 40, fontWeight: 300, opacity: acr, display: "flex", gap: 16 }}>
        {words.map(([a, rest]) => (
          <span key={a}>
            <span style={{ fontWeight: 500 }}>{a}</span>
            {rest}
          </span>
        ))}
        <span>
          <span
            style={{
              display: "inline-block",
              fontWeight: 500,
              opacity: e,
              transform: `scale(${0.4 + 0.6 * e})`,
            }}
          >
            (E)
          </span>
          Assets
        </span>
      </div>
    </div>
  );
};
