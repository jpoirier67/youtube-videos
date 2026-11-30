import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Bundled locally (public/fonts) so renders never depend on Google Fonts being reachable.
export const fontFamily = "Luckiest Guy";

loadFont({ family: fontFamily, url: staticFile("fonts/LuckiestGuy.woff2") });
