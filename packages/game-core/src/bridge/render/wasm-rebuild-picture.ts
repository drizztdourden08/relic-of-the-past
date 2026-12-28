/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../wasm-call';

const wasmRebuildPicture = (canvas: HTMLCanvasElement, isSoftware: boolean): boolean =>
  callWhenRunning<boolean>(false, (mod) => {
    Object.assign(mod, { canvas });
    return mod.ccall('WasmRebuildPicture', 'number', ['number'], [isSoftware ? 1 : 0]) === 1;
  });

export { wasmRebuildPicture };
