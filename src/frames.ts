// Frames cut from the three open films m314dl downloaded for this site. A file is
// named <film>-<mmss>-<crop>.jpg (crop: w wide, s square, p portrait); ss- in front
// means its subtitle was placed by m314ss.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/frames/*.jpg', { eager: true });
const FILMS: Record<string, string> = { tos: 'Tears of Steel', sintel: 'Sintel', bbb: 'Big Buck Bunny' };

export type Frame = { name: string; img: ImageMetadata; label: string; alt: string };

export const frames: Record<string, Frame> = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => {
    const name = path.slice(path.lastIndexOf('/') + 1, -4);
    const parts = name.split('-');
    const film = FILMS[parts.find((p) => p in FILMS)!];
    const t = parts.find((p) => /^\d{4}$/.test(p))!;
    const label = `${film} ${t.slice(0, 2)}:${t.slice(2)}`;
    const alt = name.startsWith('ss-') ? `${label}, with the subtitle m314ss synced` : `${label}, as m314dl downloaded it`;
    return [name, { name, img: mod.default, label, alt }];
  }),
);

const pick = (names: string[]) => names.map((n) => frames[n] ?? (() => { throw new Error(`no frame ${n}`); })());

// one set per project, shown beside the list and crossfaded: what that project's own tool produced
export const runs: Record<string, Frame[]> = {
  m314dl: pick(['tos-0616-w', 'sintel-0540-w', 'bbb-0810-w', 'tos-0136-w']),
  m314ss: pick(['ss-sintel-0211', 'ss-sintel-0148', 'ss-sintel-0234', 'ss-sintel-0412']),
};
