/* @layer bridge-wasm @kind logic */
import { CALM, phaseOf, swayOf, WINDOW_SHARE } from '../flame-sway';
import type { FlameNow, Sway } from '../flame-sway';
import type { WindowPatch } from '../windows';

const patchSway = ({ isFire, seed }: WindowPatch, { amount, time }: FlameNow): Sway =>
  (isFire ? swayOf(phaseOf(String(seed)), { time, amount: amount * WINDOW_SHARE }) : CALM);

export { patchSway };
