/* @layer shared-storage @kind logic */
import { PNG_HEADER_BYTES, PNG_MARK } from './png.constants';
import type { PictureSize } from './png.type';

const HEADER_NAME = 0x49484452;

const NAME_AT = PNG_MARK.length + 4;

const WIDTH_AT = NAME_AT + 4;

const HEIGHT_AT = WIDTH_AT + 4;

const pngSize = (bytes: Uint8Array): PictureSize | null => {
  if (bytes.length < WIDTH_AT + PNG_HEADER_BYTES || PNG_MARK.some((mark, at) => bytes[at] !== mark)) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint32(PNG_MARK.length) !== PNG_HEADER_BYTES || view.getUint32(NAME_AT) !== HEADER_NAME) return null;
  const size = { width: view.getUint32(WIDTH_AT), height: view.getUint32(HEIGHT_AT) };
  return size.width > 0 && size.height > 0 ? size : null;
};

export { pngSize };
