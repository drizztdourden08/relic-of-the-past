/* @layer bridge-wasm @kind logic */
import type { TrueCore } from './places.type';
import { SIDE_STATE, SIDE_STEPS, SIDE_WORDS, WHOLE_SHARE } from './room-sides.constants';
import type { SideNow } from './room-sides.type';

const sidesNow = ({ call, bytes }: TrueCore): readonly SideNow[] => {
  const at = call('WasmFluidSides'), memory = bytes(), words = new Int32Array(memory.buffer, memory.byteOffset + at, SIDE_STEPS.length * SIDE_WORDS);
  return SIDE_STEPS.map((_, side) => {
    const [state = SIDE_STATE.none, x = 0, y = 0, width = 0, height = 0, share = 0] = words.subarray(side * SIDE_WORDS, (side + 1) * SIDE_WORDS);
    return { state, part: { x, y, width, height }, share: share / WHOLE_SHARE };
  });
};

export { sidesNow };
