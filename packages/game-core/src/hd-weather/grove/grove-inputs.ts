/* @layer bridge-wasm @kind logic */
import { SHAFT_LISTS, SLANT, SWORD_PLACE } from './grove.constants';
import type { GroveNow } from './grove.type';

const groveInputs = ({ gather, relic, gleam, night, colors }: GroveNow, open: number) => ({
  air: { floats: { u_gather: gather }, vectors: { u_slant: SLANT, u_sword: [...SWORD_PLACE, relic] }, lists: SHAFT_LISTS },
  look: { floats: { u_night: night, u_gleam: gleam, u_open: open * colors * colors }, vectors: { u_sword: [...SWORD_PLACE, relic] } },
});

export { groveInputs };
