# m314.dev

The site for the m314 tools. Astro, static output, deployed on Cloudflare Pages.

```sh
npm install
npm run dev                    # http://localhost:4321
npm run sync-docs              # copy each tool's README from GitHub into src/content/docs
npm run build                  # static site in dist/
```

Cloudflare Pages: build command `npm run build`, output directory `dist`. Star counts and versions are
fetched from the GitHub API at build time; set a `GITHUB_TOKEN` variable on the build to avoid its
rate limit.

Share cards (`public/og/*.png`, 1200×630) are rendered by `scripts/og.mjs` with the site's fonts and characters;
add a line there for a new project and run it with `PLAYWRIGHT_CORE` and `CHROME_PATH` set. Search engines get the
sitemap from `public/robots.txt`, and the `public/<key>.txt` file is the IndexNow key for Bing and Yandex.

Owner details and links (name, CV, LinkedIn, sponsor) live in `src/site.ts`; an empty link is hidden. Blog posts go in
`src/content/blog/*.md` with `title`, `description` and `date` in the front matter; the Writing link
appears once one is published.

Projects, free and paid, are listed in `src/site.ts`. A free one also needs its line in `scripts/sync-docs.mjs` (that is
where its page gets its text) and one in `scripts/og.mjs`. A paid one needs `kind: 'paid'`, a `price`, a `buy`
link (a checkout or an email) and its text in `src/content/docs/<slug>.md`, and is listed in the Store on the home page. The benchmark
figures on the home page are read from the table in m314dl's docs (`src/bench.ts`), so `npm run sync-docs` updates them.

A new project gets its own character but never its own colour: the whole cast is orchid pink, milk white and charcoal, and the
shape and the prop tell them apart. Fill in the subject in `scripts/character.txt`, then draw it with the Codex CLI,
passing an existing character so the family resemblance holds:

```sh
mkdir -p /tmp/character && cp src/assets/art/dl.png /tmp/character/ref.png && cp scripts/character.txt /tmp/character/
(cd /tmp/character && codex exec --skip-git-repo-check -s workspace-write --image=ref.png - < character.txt)
magick /tmp/character/out.png -trim +repage src/assets/art/<name>.png   # then set art: '<name>' in src/site.ts
```

The frames on the site are cut from three Blender open films that m314dl downloaded; they live in `src/assets/frames`
and are picked in `src/frames.ts`.

The subtitle check on the home page and the m314ss page re-runs m314ss v0.1.0's offset search in the browser
(`src/check.ts`, a line-for-line port) on the speech onsets and cue starts m314ss found in Sintel, saved in
`src/data/m314ss-sintel.json`. `node src/check.test.mjs` checks the port against what the Go library returned.
