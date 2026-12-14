// The characters drawn for m314 (generated with GPT image, one per project, plus the
// π, the store and the paper plane). A project names its own with `art` in site.ts.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/art/*.png', { eager: true });
export const art: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.slice(path.lastIndexOf('/') + 1, -4), mod.default]),
);
