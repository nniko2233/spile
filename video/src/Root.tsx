import { Composition } from "remotion";
import { TestComposition } from "./Composition";
import { SpileTrial } from "./spile/SpileTrial";
import { DogSheet } from "./spile/DogSheet";
import { SpileWalk } from "./spile/SpileWalk";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <TestComposition />
      <Composition
        id="SpileTrial"
        component={SpileTrial}
        durationInFrames={30 * 13}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition id="SpileWalk" component={SpileWalk} durationInFrames={30 * 15} fps={30} width={1920} height={1080} />
      <Composition id="DogSheet" component={DogSheet} durationInFrames={1} fps={30} width={1920} height={1080} />
    </>
  );
};
