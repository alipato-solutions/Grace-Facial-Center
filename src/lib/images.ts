import type { ImageMetadata } from 'astro';

// Every photo in src/assets/images, keyed by file name, so data files can
// refer to an image as "carbon-doll-offer.png" and Astro still optimizes it.
const files = import.meta.glob<ImageMetadata>('../assets/images/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

export function image(name: string): ImageMetadata {
  const match = files[`../assets/images/${name}`];
  if (!match) throw new Error(`Image not found in src/assets/images: ${name}`);
  return match;
}

export const peso = (n: number) => `₱${n.toLocaleString('en-PH')}`;
