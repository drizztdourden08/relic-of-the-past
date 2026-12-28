/* @layer shared-storage @kind logic */
import { inflateRaw } from '@rotp/hub-contracts';
import { joinBytes } from './join-bytes';
import { ZLIB_HEAD_BYTES, ZLIB_TAIL_BYTES } from './png.constants';
import type { PictureSize, RgbaPicture } from './png.type';
import { readablePng } from './readable-png';
import { toRgba } from './to-rgba';
import { unfilterRows } from './unfilter-rows';

const decodePng = async (bytes: Uint8Array, limit: PictureSize): Promise<RgbaPicture | null> => {
  const png = readablePng(bytes, limit);
  if (!png) return null;

  const { chunks, header, channels } = png;
  const { width, height, color } = header;
  const packed = joinBytes(chunks.filter(({ type }) => type === 'IDAT').map(({ data }) => data));
  if (packed.length <= ZLIB_HEAD_BYTES + ZLIB_TAIL_BYTES) return null;
  const raw = await inflateRaw(packed.subarray(ZLIB_HEAD_BYTES, packed.length - ZLIB_TAIL_BYTES), (width * channels + 1) * height);
  const pixels = raw && unfilterRows(raw, header, channels);
  const rgba = pixels && toRgba(pixels, color, chunks);
  return rgba && { width, height, rgba };
};

export { decodePng };
