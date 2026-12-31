/* @layer bridge-wasm @kind logic */
import { BEHIND_BIT } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { SURFACE_BYTES } from '../ground-surfaces';
import { CLIFF_ROW, FRINGE_INK, FRINGE_INKS_IN_TREE, GRASS_INK, INKS_PER_ROW, LIP_INK, LIP_INK_IN_TREE } from './ground-kinds.constants';
import type { TileLook } from './ground-kinds.type';

const isBehind = (ink: number): boolean => (ink & BEHIND_BIT) !== 0;

const isSameInk = (own: number, ground: number): boolean => {
  const ink = own % INKS_PER_ROW, wanted = ground % INKS_PER_ROW;
  if (Math.floor((own & ~BEHIND_BIT) / INKS_PER_ROW) === CLIFF_ROW) return ink === wanted;
  if (wanted === FRINGE_INK) return FRINGE_INKS_IN_TREE.has(ink);
  if (wanted === GRASS_INK) return ink === 0;
  return ink === (wanted === LIP_INK ? LIP_INK_IN_TREE : wanted);
};

const isGround = ({ entries }: TileLook): boolean => entries.every((ink) => ink === 0 || Math.floor(ink / INKS_PER_ROW) === CLIFF_ROW);

const groundBehind = (picture: Uint8Array, looks: Iterable<TileLook>): TileLook | null => {
  for (const look of looks) if (isGround(look) && picture.every((ink, at) => !isBehind(ink) || isSameInk(ink, look.entries[at] ?? 0))) return look;
  return null;
};

const withGround = (own: TileLook, picture: Uint8Array, ground: TileLook): TileLook => {
  const pick = (mine: Uint8Array, other: Uint8Array): Uint8Array => mine.map((value, at) => (isBehind(picture[at] ?? 0) ? other[at] ?? 0 : value));
  const nothing = new Uint8Array(picture.length * SURFACE_BYTES), marks = (own.marks ?? nothing).slice();
  for (const [at, ink] of picture.entries()) if (isBehind(ink)) marks.set((ground.marks ?? nothing).subarray(at * SURFACE_BYTES, (at + 1) * SURFACE_BYTES), at * SURFACE_BYTES);
  return { ...own, marks, kinds: pick(own.kinds, ground.kinds), clean: pick(own.entries, ground.entries) };
};

export { groundBehind, withGround };
