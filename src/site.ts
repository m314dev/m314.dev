// Everything about the owner and the links lives here. A link left empty is
// hidden on the site until it is filled in.
export const owner = {
  name: 'Mohamed', // TODO: full name as it should appear to employers
  email: 'hello@m314.dev',
  cv: '', // TODO: put the CV at public/cv.pdf and set '/cv.pdf'
  linkedin: '', // TODO: https://www.linkedin.com/in/<you>
  github: 'https://github.com/mohaanymo',
  sponsor: '', // TODO: enable GitHub Sponsors, then https://github.com/sponsors/mohaanymo
};

export const org = 'https://github.com/m314dev';

export type Tool = {
  slug: 'm314dl' | 'm314ss' | 'subapi';
  repo: string;
  char: 'dl' | 'ss' | 'api';
  tag: string;
  short: string;
  line: string;
  facts: string;
  install: { label: string; cmd: string }[];
  features: string[];
};

export const tools: Tool[] = [
  {
    slug: 'm314dl',
    repo: `${org}/m314dl`,
    char: 'dl',
    tag: 'CLI',
    short: 'Downloads HLS and DASH, decrypting as it goes',
    line: 'Downloads HLS and DASH and decrypts CENC and cbcs with the keys you supply, in the same pass. There is no mp4decrypt step.',
    facts: 'MIT · Linux, macOS, Windows',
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
    repo: `${org}/m314ss`,
    char: 'ss',
    tag: 'CLI · library',
    short: 'Checks a subtitle against the audio, then syncs it',
    line: 'Listens to a video’s audio to decide whether a subtitle belongs to it. If it does, it fixes the timing. If not, it writes nothing.',
    facts: 'MIT · needs FFmpeg',
    install: [
      { label: 'Command line', cmd: 'go install github.com/m314dev/m314ss/cmd/m314ss@latest' },
      { label: 'Library', cmd: 'go get github.com/m314dev/m314ss' },
    ],
    features: [
      'Lines up cue starts with speech found in the audio, never with filenames',
      'Rejects a subtitle unless sigma and lift both clear 5',
      'Fixes offsets up to ±120 s and 23.976, 24 and 25 fps drift',
      'Finds candidates on SubDL and OpenSubtitles through subapi',
    ],
  },
  {
    slug: 'subapi',
    repo: `${org}/subapi`,
    char: 'api',
    tag: 'Go library',
    short: 'SubDL and OpenSubtitles from Go',
    line: 'One Source interface for SubDL and OpenSubtitles. Find returns candidates, and nothing downloads until you call Fetch.',
    facts: 'MIT · standard library only',
    install: [{ label: 'Go', cmd: 'go get github.com/m314dev/subapi' }],
    features: [
      'Search by TMDB id, IMDb id, or title and year',
      'Season packs opened to the episode you asked for, never a neighbour',
      'OpenSubtitles results sorted by download count',
      'Your own *http.Client for timeouts and proxies',
    ],
  },
];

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
  tools.map(async (t) => {
    const [repo, release] = await Promise.all([get(t.slug), get(`${t.slug}/releases/latest`)]);
    return [t.slug, { stars: repo?.stargazers_count, version: release?.tag_name }];
  }),
).then(Object.fromEntries);

// The motif. A π in a 120 × 100 box: the bar, a straight left leg, and a
// right leg that turns out into a foot.
export const PI_PATH =
  'M0 0H120V22H0Z M24 22H46V100H24Z M74 22H96V70A8 8 0 0 0 104 78H120V100H104A30 30 0 0 1 74 70Z';
