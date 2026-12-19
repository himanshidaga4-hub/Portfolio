import { createRequire } from 'node:module';const { chromium } = createRequire(import.meta.url)(process.env.NODE_PATH+'/playwright');
import { execSync } from 'node:child_process';
import { mkdirSync, readdirSync, renameSync, rmSync } from 'node:fs';
import path from 'node:path';
const here = path.resolve('scripts'), tmp = path.resolve('.tmp-rec'), out = path.resolve('public/media');
mkdirSync(tmp, { recursive: true }); mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (let m = 0; m < 6; m++) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: tmp, size: { width: 1280, height: 720 } } });
  const page = await ctx.newPage();
  await page.goto('file://' + here + '/mock.html?m=' + m);
  await page.waitForTimeout(9000);
  await ctx.close();
  const f = readdirSync(tmp).find(x => x.endsWith('.webm') && !/^p\d/.test(x));
  renameSync(path.join(tmp, f), path.join(tmp, `p${m}.webm`));
  const src = path.join(tmp, `p${m}.webm`), n = `p${m + 1}`;
  execSync(`ffmpeg -y -loglevel error -ss 0.9 -t 8 -i ${src} -an -c:v libx264 -preset veryfast -crf 26 -pix_fmt yuv420p -vf scale=1280:720 -movflags +faststart ${out}/${n}.mp4`);
  execSync(`ffmpeg -y -loglevel error -ss 0.9 -t 8 -i ${src} -an -c:v libx264 -preset veryfast -crf 30 -pix_fmt yuv420p -vf scale=640:360 -movflags +faststart ${out}/${n}-m.mp4`);
  execSync(`ffmpeg -y -loglevel error -ss 3 -i ${src} -frames:v 1 -vf scale=1280:720 ${out}/${n}.jpg`);
}
await browser.close();
rmSync(tmp, { recursive: true, force: true });
console.log('done');
