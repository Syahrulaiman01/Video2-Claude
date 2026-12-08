// Render preview stills at given seconds: node stills.mjs out_dir 0.5 1.8 ...
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const root = path.resolve(process.cwd());
const [outDir, ...secs] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), publicDir: path.join(root, "public") });
const comp = await selectComposition({ serveUrl, id: "FishSpeak", inputProps: { withAudio: false } });
for (const s of secs) {
  const frame = Math.round(parseFloat(s) * 30);
  await renderStill({ composition: comp, serveUrl, frame, output: path.join(outDir, `f_${s.padStart(5, "0")}.png`), inputProps: { withAudio: false }, scale: 0.5 });
  process.stdout.write(s + " ");
}
