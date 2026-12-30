/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { COLOR_BYTES, PICTURES } from './file-select.constants';
import type { FileSelectPicture, FileSelectPictureKind } from './file-select.type';

const wasmGetFileSelectPicture = (kind: FileSelectPictureKind): FileSelectPicture | null => {
  const { which, width, height } = PICTURES[kind];
  return callPtr('WasmGetFileSelectPicture', ({ HEAPU8 }, ptr) => ({
    width, height, colors: new Uint8ClampedArray(HEAPU8.slice(ptr, ptr + width * height * COLOR_BYTES)),
  }), { argTypes: ['number'], args: [which] });
};

export { wasmGetFileSelectPicture };
