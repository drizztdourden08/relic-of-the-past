/* @layer bridge-wasm @kind logic */
import { FALL_MS, RISE_MS } from './light-source.constants';

const stepShare = (share: number, want: number, elapsed: number): number =>
  (want > share ? Math.min(want, share + elapsed / RISE_MS) : Math.max(want, share - elapsed / FALL_MS));

export { stepShare };
