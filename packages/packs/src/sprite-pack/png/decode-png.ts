/* @layer shared-storage @kind logic */
import { inflateRaw } from '@rotp/hub-contracts';
import { PNG_CHANNELS, PNG_DEPTH, ZLIB_HEAD_BYTES, ZLIB_TAIL_BYTES } from './png.constants';
import type { PictureSize, PngChunk, RgbaPicture } from './png.type';
import { pngHeaderOf } from './png-header-of';
import { readPngChunks } from './read-png-chunks';
import { toRgba } from './to-rgba';
import { unfilterRows } from './unfilter-rows';

const packedData = (chunks: readonly PngChunk[]): Uint8Array => {
  const parts = chunks.filter((chunk) => chunk.type === 'IDAT').map((chunk) => chunk.data);
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
};

const decodePng = async (bytes: Uint8Array, limit: PictureSize): Promise<RgbaPicture | null> => {
  const chunks = readPngChunks(bytes);
  const header = chunks ? pngHeaderOf(chunks) : null;
  if (!chunks || !header) return null;
  const { width, height, depth, color, interlace } = header;
  const channels = PNG_CHANNELS[color];
  if (channels === undefined || depth !== PNG_DEPTH || interlace !== 0) return null;
  if (width < 1 || height < 1 || width > limit.width || height > limit.height) return null;

  const packed = packedData(chunks);
  if (packed.length <= ZLIB_HEAD_BYTES + ZLIB_TAIL_BYTES) return null;
  const raw = await inflateRaw(packed.subarray(ZLIB_HEAD_BYTES, packed.length - ZLIB_TAIL_BYTES), (width * channels + 1) * height);
  const pixels = raw ? unfilterRows(raw, header, channels) : null;
  const rgba = pixels ? toRgba(pixels, color, chunks) : null;
  return rgba ? { width, height, rgba } : null;
};

export { decodePng };
