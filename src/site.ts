// Everything about the owner and the links lives here. A link left empty is
// hidden on the site until it is filled in.
export const owner = {
  name: 'Mohamed Hany',
  email: 'hello@m314.dev',
  cv: '', // TODO: put the CV at public/cv.pdf and set '/cv.pdf'
  linkedin: 'https://www.linkedin.com/in/mohaanymo/',
  github: 'https://github.com/mohaanymo',
  sponsor: '', // TODO: enable GitHub Sponsors, then https://github.com/sponsors/mohaanymo
};

export const org = 'https://github.com/m314dev';

// Every project on the site, open source or for sale. Each has its text in
// src/content/docs and its page at /<slug>; a paid one needs `buy`.
export type Project = {
  slug: string;
  kind: 'open' | 'paid';
  price: string; // 'Free', or the price as it should read: '$49'
  offer?: { price: string; until: string }; // a lower price up to and including a day, '2027-01-27'
  terms: string; // what the price buys: 'MIT licence', 'one-time, one server'
  what: string; // a few words beside its name in the list
  tags: [string, string]; // the two-part label on its card, said with a little fun
  art?: string; // its character in src/assets/art, without .png
  year: number;
  tag: string;
  short: string;
  line: string;
  facts: string;
  repo?: string;
  buy?: string; // where a paid project's main button goes: a checkout link, or an email
  os?: string; // what it runs on, when that is not Linux, macOS and Windows
  install: { label: string; cmd: string }[];
  features: string[];
};

export const projects: Project[] = [
  {
    slug: 'm314dl',
    kind: 'open',
    price: 'Free',
    terms: 'MIT licence',
    what: 'Stream downloader, decrypter',
    tags: ['Decrypts', 'In memory'],
    art: 'dl',
    year: 2026,
    repo: `${org}/m314dl`,
    tag: 'CLI',
    short: 'Downloads HLS and DASH, decrypting as it goes',
    line: 'Downloads HLS and DASH and decrypts CENC and cbcs with the keys you supply, in the same pass. There is no mp4decrypt step.',
    facts: 'MIT · Linux, macOS, Windows · needs FFmpeg to mux',
    install: [
      { label: 'Homebrew', cmd: 'brew install m314dev/tap/m314dl' },
      { label: 'Scoop', cmd: 'scoop bucket add m314dev https://github.com/m314dev/scoop-bucket\nscoop install m314dl' },
      { label: 'Go', cmd: 'go install github.com/m314dev/m314dl@latest' },
      { label: 'Docker', cmd: 'docker run --rm -v "$PWD:/data" ghcr.io/m314dev/m314dl -o out.mp4 <url>' },
    ],
    features: [
      'cenc, cbcs, cens and cbc1 decrypted in memory, one fragment at a time',
      'HLS, DASH, Smooth Streaming, plain files and M3U playlists',
      'Records live streams and serves them again as HLS, MPEG-TS or DASH',
      'Resumes byte for byte after a hard kill',
    ],
  },
  {
    slug: 'm314ss',
    kind: 'open',
    price: 'Free',
    terms: 'MIT licence',
    what: 'Subtitle checker, syncer',
    tags: ['Listens', 'Closely'],
    art: 'ss',
    year: 2026,
    repo: `${org}/m314ss`,
    tag: 'CLI · library',
    short: 'Checks a subtitle against the audio, then syncs it',
    line: 'Listens to a video’s audio to decide whether a subtitle belongs to it. If it does, it fixes the timing. If not, it writes nothing.',
    facts: 'MIT · Linux, macOS, Windows · needs FFmpeg',
    install: [
      { label: 'Homebrew', cmd: 'brew install m314dev/tap/m314ss' },
      { label: 'Scoop', cmd: 'scoop bucket add m314dev https://github.com/m314dev/scoop-bucket\nscoop install m314ss' },
      { label: 'Go', cmd: 'go install github.com/m314dev/m314ss/cmd/m314ss@latest' },
      { label: 'Docker', cmd: 'docker run --rm -v "$PWD:/data" ghcr.io/m314dev/m314ss -srt subtitle.srt -video movie.mkv' },
      { label: 'Go library', cmd: 'go get github.com/m314dev/m314ss' },
    ],
    features: [
      'Lines up cue starts with speech found in the audio, never with filenames',
      'Rejects a subtitle unless sigma clears 6.5 and lift clears 5 points',
      'Fixes a late subtitle, 23.976, 24 and 25 fps drift, and ad-break cuts',
      'Finds candidates on SubDL and OpenSubtitles through subapi',
    ],
  },
  {
    slug: 'subapi',
    kind: 'open',
    price: 'Free',
    terms: 'MIT licence',
    what: 'Subtitle search, Go',
    tags: ['Fetches', 'Politely'],
    art: 'api',
    year: 2026,
    repo: `${org}/subapi`,
    tag: 'Go library',
    short: 'SubDL, Wyzie and OpenSubtitles from Go',
    line: 'One Source interface for SubDL, Wyzie and OpenSubtitles. Find returns candidates, and nothing downloads until you call Fetch.',
    facts: 'MIT · one dependency, for .rar packs',
    install: [{ label: 'Go', cmd: 'go get github.com/m314dev/subapi' }],
    features: [
      'Search by TMDB id, IMDb id, or title and year',
      'Season packs opened to the episode you asked for, never a neighbour',
      'OpenSubtitles results sorted by download count',
      'Your own *http.Client for timeouts and proxies',
    ],
  },
  {
    slug: 'pivana',
    kind: 'paid',
    price: '$200/month',
    offer: { price: '$150/month', until: '2027-01-27' },
    terms: 'One installation, one brand',
    what: 'Streaming panel',
    tags: ['Runs', 'The show'],
    art: 'pivana',
    year: 2026,
    buy: `mailto:${owner.email}?subject=pivana&body=${encodeURIComponent('What I want to run on it:\n\nHow many servers:\n\nMy name:\n')}`,
    os: 'Linux',
    tag: 'Self-hosted',
    short: 'The panel for a streaming service you run yourself',
    line: 'Subscribers, resellers, live channels, films and the servers that deliver them, managed in one panel under your own brand.',
    facts: 'Linux x86-64 with Docker · commercial licence · comes without content',
    install: [],
    features: [
      'Panels for admins, resellers and customers',
      'Live channels, 24/7 channels from your own library, films and series',
      'Load balancing, and updates one server at a time with a way back',
      'Your name, colours and logo',
    ],
  },
];

// The offer on a project while it lasts. The site is static, so the price goes back at the first build after that day.
export const offerOn = (p: Project) => {
  if (!p.offer || new Date() > new Date(`${p.offer.until}T23:59:59Z`)) return;
  return { ...p.offer, day: new Date(p.offer.until).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) };
};

// Stars and the latest release per repo, fetched once per build. Set
// GITHUB_TOKEN on the build to lift the 60-requests-an-hour limit. A failed
// fetch leaves the numbers off the page instead of failing the build.
const get = (path: string) =>
  fetch(`https://api.github.com/repos/m314dev/${path}`, {
    headers: process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {},
  })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);

export const stats: Promise<Record<string, { stars?: number; version?: string }>> = Promise.all(
  projects.filter((p) => p.repo).map(async (p) => {
    const [repo, release] = await Promise.all([get(p.slug), get(`${p.slug}/releases/latest`)]);
    return [p.slug, { stars: repo?.stargazers_count, version: release?.tag_name }];
  }),
).then(Object.fromEntries);
