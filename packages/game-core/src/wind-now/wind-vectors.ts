/* @layer bridge-wasm @kind logic */
import type { WindState } from './wind-now.type';

const windVectors = ({ way, middle, phases, length, peak, strength }: WindState): Record<string, readonly number[]> => ({
  u_windWay: way, u_windMiddle: middle, u_windPhase: phases, u_windSize: [length, peak, strength],
});

export { windVectors };
