/* @layer shared-storage @kind logic */
import { PNG_HEADER_BYTES, PNG_MARK } from './png.constants';
import type { PictureSize } from './png.type';
import { HEADER_NAME, NAME_AT, WIDTH_AT, HEIGHT_AT } from './png-size.constants';

const pngSize = (bytes: Uint8Array): PictureSize | null => {
  if (bytes.length < WIDTH_AT + PNG_HEADER_BYTES || PNG_MARK.some((mark, at) => bytes[at] !== mark)) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint32(PNG_MARK.length) !== PNG_HEADER_BYTES || view.getUint32(NAME_AT) !== HEADER_NAME) return null;
  const size = { width: view.getUint32(WIDTH_AT), height: view.getUint32(HEIGHT_AT) };
  return size.width > 0 && size.height > 0 ? size : null;
};

export { pngSize };
