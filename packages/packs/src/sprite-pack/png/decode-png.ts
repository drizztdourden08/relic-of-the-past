/* @layer shared-storage @kind logic */
import { inflateRaw } from '@rotp/hub-contracts';
import { joinBytes } from './join-bytes';
import { PNG_CHANNELS, PNG_DEPTH, ZLIB_HEAD_BYTES, ZLIB_TAIL_BYTES } from './png.constants';
import type { PictureSize, PngHeader, RgbaPicture } from './png.type';
import { pngHeaderOf } from './png-header-of';
import { readPngChunks } from './read-png-chunks';
import { toRgba } from './to-rgba';
import { unfilterRows } from './unfilter-rows';

const fits = ({ width, height }: PictureSize, limit: PictureSize): boolean =>
  width >= 1 && height >= 1 && width <= limit.width && height <= limit.height;

const channelsOf = ({ depth, color, interlace }: PngHeader): number | null =>
  (depth === PNG_DEPTH && interlace === 0 ? PNG_CHANNELS[color] ?? null : null);

const decodePng = async (bytes: Uint8Array, limit: PictureSize): Promise<RgbaPicture | null> => {
  const chunks = readPngChunks(bytes);
  const header = chunks ? pngHeaderOf(chunks) : null;
  const channels = header ? channelsOf(header) : null;
  if (!chunks || !header || channels === null || !fits(header, limit)) return null;

  const { width, height, color } = header;
  const packed = joinBytes(chunks.filter(({ type }) => type === 'IDAT').map(({ data }) => data));
  if (packed.length <= ZLIB_HEAD_BYTES + ZLIB_TAIL_BYTES) return null;
  const raw = await inflateRaw(packed.subarray(ZLIB_HEAD_BYTES, packed.length - ZLIB_TAIL_BYTES), (width * channels + 1) * height);
  const pixels = raw && unfilterRows(raw, header, channels);
  const rgba = pixels && toRgba(pixels, color, chunks);
  return rgba && { width, height, rgba };
};

export { decodePng };
