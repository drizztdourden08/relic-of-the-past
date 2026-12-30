/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { decodeNameGrid } from './decode-name-grid';
import type { NameGrid } from './file-select.type';

const wasmGetNameGrid = (): NameGrid | null => callPtr('WasmGetNameGrid', ({ HEAPU8 }, ptr) => decodeNameGrid(HEAPU8, ptr));

export { wasmGetNameGrid };
