// Copies each tool's README from GitHub (m314dev/<tool>, default branch) into
// src/content/docs/<tool>.md. Run it with `npm run sync-docs`.
//
// Relative links in a README point into its repo, so they are rewritten to
// absolute GitHub URLs. Dropped on the way: the H1 (the page prints the title),
// the "Contents" list (the page builds its own from the headings), and badges and
// pictures (they are drawn for GitHub's page, and their data is in the text or a table).
// m314dl keeps its full reference in docs/index.md; it goes where the README has
// its "Documentation" list of links.
import { writeFile } from 'node:fs/promises';

const DESCRIPTION = {
  m314dl: 'A fast HLS and DASH downloader in one Go binary, with native CENC and cbcs decryption.',
  m314ss: 'Checks whether a subtitle belongs to a video by listening to its audio, then syncs it.',
  subapi: 'A Go client for the SubDL, Wyzie and OpenSubtitles subtitle APIs.',
};

const section = (name) => new RegExp(`^## ${name}\\n[\\s\\S]*?(?=^## )`, 'm');

async function page(tool, path) {
  const res = await fetch(`https://raw.githubusercontent.com/m314dev/${tool}/HEAD/${path}`);
  if (!res.ok) throw new Error(`${tool}/${path}: HTTP ${res.status}`); // never write an error page over the docs
  const base = `https://github.com/m314dev/${tool}/blob/HEAD/${path}`;
  return (await res.text())
    .replace(/^---\n[\s\S]*?\n---\n+/, '')
    .replace(/^\[!\[.*\n/gm, '')
    .replace(/<picture>[\s\S]*?<\/picture>|<p align="center"><img [^>]*><\/p>|<img [^>]*>/g, '')
    .replace(section('Contents'), '')
    .replace(/(\]\()(?!https?:|#|mailto:)([^)]+)\)/g, (_, pre, to) =>
      to.startsWith('docs/index.md#') ? `${pre}${to.slice('docs/index.md'.length)})` : `${pre}${new URL(to, base).href})`)
    .replace(/^# .*\n+/m, '')
    // until subapi is tagged again: v0.1.0 declares its old module path, so a plain `go get` fails
    .replace(/go get github\.com\/m314dev\/subapi(?!@)/g, '$&@main')
    .replace(/\n{3,}/g, '\n\n')
    .trimStart();
}

for (const tool of Object.keys(DESCRIPTION)) {
  let body = await page(tool, 'README.md');
  if (section('Documentation').test(body)) {
    const reference = await page(tool, 'docs/index.md');
    body = body.replace(section('Documentation'), () => `${reference.slice(reference.search(/^## /m)).trimEnd()}\n\n`);
  }
  const front = `---\ntitle: ${tool}\ndescription: ${JSON.stringify(DESCRIPTION[tool])}\nrepo: https://github.com/m314dev/${tool}\n---\n\n`;
  await writeFile(new URL(`../src/content/docs/${tool}.md`, import.meta.url), front + body);
  console.log(`${tool}: ${body.length} chars`);
}
