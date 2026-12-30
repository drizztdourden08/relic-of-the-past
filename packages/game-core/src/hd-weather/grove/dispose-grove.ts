/* @layer bridge-wasm @kind logic */
import type { GrovePasses } from './grove.type';

const disposeGrove = (passes: GrovePasses | null): void => {
  passes?.air.dispose();
  passes?.look.dispose();
};

export { disposeGrove };
