/* @layer bridge-wasm @kind logic */
import { FULL_CHANNEL, OWN_MARK } from './room-scene.constants';

const markOverhangs = (band: Uint8Array, shade: Float32Array, feet: Uint8Array): void => {
  for (const [at, over] of shade.entries()) if (over > 0 && (feet[at] ?? 0) < OWN_MARK) band[at] = Math.round(over * FULL_CHANNEL);
};

export { markOverhangs };
