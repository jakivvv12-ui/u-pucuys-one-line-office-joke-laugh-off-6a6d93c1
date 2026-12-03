import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const joke = "Our open-plan office turned my cubicle into a podcast studio: one deadline, three commentators, zero mute button.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${joke}\n`, "utf8");
