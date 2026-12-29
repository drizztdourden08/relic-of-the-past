/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { POSE_BYTES } from './play-together.constants';

/** How this player looks in the frame just run, packed; null while the drawing of others is closed. */
const wasmGetPlayerPose = (): Uint8Array | null =>
  callPtr('WasmGetPlayerPose', (mod, ptr) => mod.HEAPU8.slice(ptr, ptr + POSE_BYTES));

export { wasmGetPlayerPose };
