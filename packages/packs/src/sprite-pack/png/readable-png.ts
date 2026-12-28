/* @layer shared-storage @kind logic */
import { PNG_CHANNELS, PNG_DEPTH } from './png.constants';
import type { PictureSize, PngHeader, ReadablePng } from './png.type';
import { pngHeaderOf } from './png-header-of';
import { readPngChunks } from './read-png-chunks';

const fits = ({ width, height }: PictureSize, limit: PictureSize): boolean =>
  width >= 1 && height >= 1 && width <= limit.width && height <= limit.height;

const channelsOf = ({ depth, color, interlace }: PngHeader): number | null =>
  (depth === PNG_DEPTH && interlace === 0 ? PNG_CHANNELS[color] ?? null : null);

const readablePng = (bytes: Uint8Array, limit: PictureSize): ReadablePng | null => {
  const chunks = readPngChunks(bytes);
  const header = chunks ? pngHeaderOf(chunks) : null;
  if (!chunks || !header || !fits(header, limit)) return null;
  const channels = channelsOf(header);
  return channels === null ? null : { chunks, header, channels };
};

export { readablePng };
