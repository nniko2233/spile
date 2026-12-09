import { Composition } from "remotion";
import { TestComposition } from "./Composition";
import { SpileTrial } from "./spile/SpileTrial";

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
    </>
  );
};
