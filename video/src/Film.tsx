import { Audio } from "@remotion/media";
import { Series, staticFile } from "remotion";
import { Close, CLOSE_S } from "./scenes/Close";
import { Decide, DECIDE_S } from "./scenes/Decide";
import { Measure, MEASURE_S } from "./scenes/Measure";
import { Opening, OPENING_S } from "./scenes/Opening";
import { Price, PRICE_S } from "./scenes/Price";
import { Risk, RISK_S } from "./scenes/Risk";
import { Together, TOGETHER_S } from "./scenes/Together";

export const FPS = 30;

// The film, act by act. Each act is also its own composition in Studio.
export const ACTS = [
  { id: "Act1-Opening", component: Opening, seconds: OPENING_S },
  { id: "Act2-Measure", component: Measure, seconds: MEASURE_S },
  { id: "Act3-Risk", component: Risk, seconds: RISK_S },
  { id: "Act4-Price", component: Price, seconds: PRICE_S },
  { id: "Act5-Decide", component: Decide, seconds: DECIDE_S },
  { id: "Act6-Together", component: Together, seconds: TOGETHER_S },
  { id: "Act7-Close", component: Close, seconds: CLOSE_S },
] as const;

export const FILM_FRAMES = ACTS.reduce((n, a) => n + a.seconds * FPS, 0);

// The score (music/score.py) is written to these act lengths: change one and
// regenerate the music.
export const SCORE = staticFile("music/score.mp3");

export const Film: React.FC = () => (
  <>
    <Series>
      {ACTS.map((a) => (
        <Series.Sequence key={a.id} durationInFrames={a.seconds * FPS} name={a.id}>
          <a.component />
        </Series.Sequence>
      ))}
    </Series>
    <Audio src={SCORE} name="Score" />
  </>
);

// One act on its own, with its stretch of the score, for Studio.
export const actWithScore = (index: number) => {
  const a = ACTS[index];
  const start = ACTS.slice(0, index).reduce((n, x) => n + x.seconds * FPS, 0);
  const C: React.FC = () => (
    <>
      <a.component />
      <Audio src={SCORE} trimBefore={start} name="Score" />
    </>
  );
  return C;
};

export const ACT_COMPONENTS = ACTS.map((_, i) => actWithScore(i));
