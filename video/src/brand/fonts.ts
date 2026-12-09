import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Outfit is bundled in public/fonts (SIL OFL, see OFL.txt) so renders need no
// network. Same typeface as the SPILE app (PROJECT.md, "Look").
export const fontFamily = "Outfit";

for (const weight of ["300", "500"] as const) {
  loadFont({
    family: fontFamily,
    url: staticFile(`fonts/outfit-latin-${weight}-normal.woff2`),
    weight,
  });
}
