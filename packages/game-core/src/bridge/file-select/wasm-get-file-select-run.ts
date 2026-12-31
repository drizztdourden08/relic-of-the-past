/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { COLOR_BYTES, SMALL_SIDE } from './file-select.constants';
import type { FileSelectPicture } from './file-select.type';

const wasmGetFileSelectRun = (file: number, step: number): FileSelectPicture | null =>
  callPtr('WasmGetFileSelectRunPicture', ({ HEAPU8 }, ptr) => ({
    width: SMALL_SIDE,
    height: SMALL_SIDE,
    colors: new Uint8ClampedArray(HEAPU8.slice(ptr, ptr + SMALL_SIDE * SMALL_SIDE * COLOR_BYTES)),
  }), { argTypes: ['number', 'number'], args: [file, step] });

export { wasmGetFileSelectRun };
