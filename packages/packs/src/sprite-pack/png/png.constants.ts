/* @layer shared-storage @kind constants */
const PNG_MARK: readonly number[] = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const PNG_HEADER_BYTES = 13;

const PNG_CHUNK_FRAME = 12;

const PNG_DEPTH = 8;

const PNG_COLOR = { rgb: 2, indexed: 3, rgba: 6 } as const;

const PNG_CHANNELS: Readonly<Record<number, number>> = { [PNG_COLOR.rgb]: 3, [PNG_COLOR.indexed]: 1, [PNG_COLOR.rgba]: 4 };

const ZLIB_HEAD_BYTES = 2;

const ZLIB_TAIL_BYTES = 4;

const ZLIB_STORED_HEAD: readonly number[] = [0x78, 0x01];

const STORED_BLOCK_MAX = 0xffff;

const ADLER_MOD = 65521;

const OPAQUE = 0xff;

const RGBA = 4;

const TYPE_AT = 4;

const DATA_AT = 8;

const RGB = 3;

const BLOCK_HEAD = 5;

export {
  ADLER_MOD, BLOCK_HEAD, DATA_AT, OPAQUE, PNG_CHANNELS, PNG_CHUNK_FRAME, PNG_COLOR, PNG_DEPTH, PNG_HEADER_BYTES, PNG_MARK,
  RGB, RGBA, STORED_BLOCK_MAX, TYPE_AT, ZLIB_HEAD_BYTES, ZLIB_STORED_HEAD, ZLIB_TAIL_BYTES,
};
