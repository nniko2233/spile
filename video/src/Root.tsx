import { Composition, Folder } from "remotion";
import { TestComposition } from "./Composition";
import { ACTS, Film, FILM_FRAMES, FPS } from "./Film";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Film" component={Film} durationInFrames={FILM_FRAMES} fps={FPS} width={1920} height={1080} />
      <Folder name="Acts">
        {ACTS.map((a) => (
          <Composition key={a.id} id={a.id} component={a.component} durationInFrames={a.seconds * FPS} fps={FPS} width={1920} height={1080} />
        ))}
      </Folder>
      <TestComposition />
    </>
  );
};
