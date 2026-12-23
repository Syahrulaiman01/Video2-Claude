// Storyboard stills: node sb.mjs ../storyboard/storyboard.json ../storyboard/frames [only,list]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "fs"; import path from "path";
const root = path.resolve(process.cwd());
const [plan, outDir, only] = process.argv.slice(2);
const want = only ? new Set(only.split(",").map(Number)) : null;
const frames = JSON.parse(fs.readFileSync(plan, "utf8")).frames.filter((f) => !want || want.has(f.n));
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), publicDir: path.join(root, "public") });
const comp = await selectComposition({ serveUrl, id: "Film", inputProps: { withAudio: false } });
for (const f of frames) {
  await renderStill({ composition: comp, serveUrl, frame: Math.round(f.t * comp.fps), output: path.join(outDir, String(f.n).padStart(2, "0") + ".png"), inputProps: { withAudio: false }, scale: 0.5 });
  process.stdout.write(f.n + " ");
}
