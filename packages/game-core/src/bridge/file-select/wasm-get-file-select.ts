/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { decodeFileSelect } from './decode-file-select';
import type { FileSelectFrame } from './file-select.type';

const wasmGetFileSelect = (): FileSelectFrame | null => callPtr('WasmGetFileSelect', ({ HEAPU8 }, ptr) => decodeFileSelect(HEAPU8, ptr));

export { wasmGetFileSelect };
