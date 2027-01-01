/* @layer bridge-wasm @kind logic */
import { numberCall } from '../../bridge/wasm-call';

const NO_DROPS = [0, 0, -1, 0] as const;

const footDrops = (x: number, y: number): readonly number[] => {
  const step = numberCall('WasmPuddleStep', 0);
  if (!step) return NO_DROPS;
  return [x + (step & 127) - 64, y + ((step >> 7) & 127) - 64, ((step >> 14) & 15) - 1, step >> 18];
};

export { footDrops, NO_DROPS };
