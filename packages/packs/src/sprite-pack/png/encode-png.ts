/* @layer shared-storage @kind logic */
import { crc32 } from './crc32';
import { PNG_CHUNK_FRAME, PNG_COLOR, PNG_DEPTH, PNG_HEADER_BYTES, PNG_MARK } from './png.constants';
import type { RgbaPicture } from './png.type';
import { storedZlib } from './stored-zlib';

const RGBA = 4;

const TYPE_AT = 4;

const DATA_AT = 8;

const chunk = (type: string, data: Uint8Array): Uint8Array => {
  const out = new Uint8Array(PNG_CHUNK_FRAME + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  out.set([...type].map((letter) => letter.charCodeAt(0)), TYPE_AT);
  out.set(data, DATA_AT);
  view.setUint32(DATA_AT + data.length, crc32(out.subarray(TYPE_AT, DATA_AT + data.length)));
  return out;
};

const header = ({ width, height }: RgbaPicture): Uint8Array => {
  const out = new Uint8Array(PNG_HEADER_BYTES);
  const view = new DataView(out.buffer);
  view.setUint32(0, width);
  view.setUint32(TYPE_AT, height);
  out.set([PNG_DEPTH, PNG_COLOR.rgba], DATA_AT);
  return out;
};

const rows = ({ width, height, rgba }: RgbaPicture): Uint8Array => {
  const stride = width * RGBA;
  const out = new Uint8Array((stride + 1) * height);
  for (let row = 0; row < height; row += 1) out.set(rgba.subarray(row * stride, (row + 1) * stride), row * (stride + 1) + 1);
  return out;
};

const encodePng = (picture: RgbaPicture): Uint8Array => {
  const parts = [
    Uint8Array.from(PNG_MARK),
    chunk('IHDR', header(picture)),
    chunk('IDAT', storedZlib(rows(picture))),
    chunk('IEND', new Uint8Array(0)),
  ];
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
};

export { encodePng };
