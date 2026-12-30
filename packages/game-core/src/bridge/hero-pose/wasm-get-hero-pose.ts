/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { COLOR_BYTES, POSE_AT, POSE_KINDS, POSE_SIDE } from './hero-pose.constants';
import type { HeroPoseKind, HeroPosePicture } from './hero-pose.type';

const wasmGetHeroPose = (kind: HeroPoseKind, step: number): HeroPosePicture | null => (
  callPtr('WasmGetHeroPose', ({ HEAPU8 }, ptr) => {
    const count = POSE_SIDE * POSE_SIDE;
    const end = ptr + count * COLOR_BYTES;
    return {
      side: POSE_SIDE,
      at: POSE_AT,
      colors: new Uint8ClampedArray(HEAPU8.slice(ptr, end)),
      pieces: HEAPU8.slice(end, end + count),
    };
  }, { argTypes: ['number', 'number'], args: [POSE_KINDS[kind], step] })
);

export { wasmGetHeroPose };
