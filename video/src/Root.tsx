import { Composition, Folder } from "remotion";
import { TestComposition } from "./Composition";
import { ACT_COMPONENTS, ACTS, Film, FILM_FRAMES, FPS } from "./Film";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Film" component={Film} durationInFrames={FILM_FRAMES} fps={FPS} width={1920} height={1080} />
      <Folder name="Acts">
        {ACTS.map((a, i) => (
          <Composition key={a.id} id={a.id} component={ACT_COMPONENTS[i]} durationInFrames={a.seconds * FPS} fps={FPS} width={1920} height={1080} />
        ))}
      </Folder>
      <TestComposition />
    </>
  );
};
