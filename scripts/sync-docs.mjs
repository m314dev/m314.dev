// Copies each tool's README from GitHub (m314dev/<tool>, default branch) into
// src/content/docs/<tool>.md. Run it with `npm run sync-docs`.
//
// Relative links and images in a README point into its repo, so they are
// rewritten to absolute GitHub URLs. The README's own H1 is dropped because
// the page prints the title, and a "Contents" list because the page builds
// its own from the headings.
import { writeFile } from 'node:fs/promises';

const DESCRIPTION = {
  m314dl: 'A fast HLS and DASH downloader in one Go binary, with native CENC and cbcs decryption.',
  m314ss: 'Checks whether a subtitle belongs to a video by listening to its audio, then syncs it.',
  subapi: 'A Go client for the SubDL and OpenSubtitles subtitle APIs.',
};
for (const tool of Object.keys(DESCRIPTION)) {
  const repo = `https://github.com/m314dev/${tool}`;
  const md = await (await fetch(`https://raw.githubusercontent.com/m314dev/${tool}/HEAD/README.md`)).text();

  const body = md
    .replace(/^# .*\n+/, '')
    .replace(/^## Contents\n[\s\S]*?(?=^## )/m, '')
    .replace(/(!?\[[^\]]*\]\()(?!https?:|#|mailto:)([^)]+)\)/g, (_, pre, path) => {
      const raw = pre.startsWith('!');
      return `${pre}${repo}/${raw ? 'raw' : 'blob'}/HEAD/${path.replace(/^\.\//, '')})`;
    });

  const front = `---\ntitle: ${tool}\ndescription: ${JSON.stringify(DESCRIPTION[tool])}\nrepo: ${repo}\n---\n\n`;
  await writeFile(new URL(`../src/content/docs/${tool}.md`, import.meta.url), front + body);
  console.log(`${tool}: ${body.length} chars`);
}
