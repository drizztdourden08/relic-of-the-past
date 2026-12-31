/* @layer bridge-wasm @kind logic */
import { SURFACE_BYTES } from '../ground-surfaces';
import type { TileLook } from './ground-kinds.type';
import { isBehind } from './is-behind';

const withGround = (own: TileLook, picture: Uint8Array, ground: TileLook): TileLook => {
  const pick = (mine: Uint8Array, other: Uint8Array): Uint8Array => mine.map((value, at) => (isBehind(picture[at] ?? 0) ? other[at] ?? 0 : value));
  const nothing = new Uint8Array(picture.length * SURFACE_BYTES), marks = (own.marks ?? nothing).slice();
  for (const [at, ink] of picture.entries()) if (isBehind(ink)) marks.set((ground.marks ?? nothing).subarray(at * SURFACE_BYTES, (at + 1) * SURFACE_BYTES), at * SURFACE_BYTES);
  return { ...own, marks, kinds: pick(own.kinds, ground.kinds), clean: pick(own.entries, ground.entries) };
};

export { withGround };
