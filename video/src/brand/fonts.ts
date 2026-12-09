import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Bundled in public/fonts (SIL OFL) so renders need no network. Same faces as
// the app and the pitch deck: Outfit for type, JetBrains Mono for eyebrows.
export const fontFamily = "Outfit";
export const monoFamily = "JetBrains Mono";

for (const weight of ["300", "500"] as const) {
  loadFont({
    family: fontFamily,
    url: staticFile(`fonts/outfit-latin-${weight}-normal.woff2`),
    weight,
  });
}
loadFont({
  family: monoFamily,
  url: staticFile("fonts/jetbrains-mono-latin-400-normal.woff2"),
  weight: "400",
});
