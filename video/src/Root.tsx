import { Composition } from "remotion";
import { TestComposition } from "./Composition";
import { Opening } from "./scenes/Opening";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Opening"
        component={Opening}
        durationInFrames={30 * 24}
        fps={30}
        width={1920}
        height={1080}
      />
      <TestComposition />
    </>
  );
};
