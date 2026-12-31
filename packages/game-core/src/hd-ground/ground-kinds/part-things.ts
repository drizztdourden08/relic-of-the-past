/* @layer bridge-wasm @kind logic */
import { createSpread } from './create-spread';
import { eachInTile } from './each-in-tile';
import { SURFACE } from '../ground-surfaces';
import { DOT, KIND, PIXELS_PER_STEP, SMALL_THING_PX } from './ground-kinds.constants';
import type { KindsDraft, KindsStep, Spread } from './ground-kinds.type';
import { kindSet } from './kind-set';
import { addKnownRim } from './known-rim';

const seedBig = (draft: KindsDraft, spread: Spread, solid: Uint8Array): void => {
  for (let cell = 0; cell < draft.looks.length; cell += 1) {
    if (draft.looks[cell]?.isMeadow) continue;
    let filled = 0;
    eachInTile(cell, draft, (at) => { filled += solid[draft.kinds[at] ?? 0] ?? 0; });
    if (filled > SMALL_THING_PX) eachInTile(cell, draft, spread.add);
  }
};

const partThings = (draft: KindsDraft): KindsStep => {
  const { kinds } = draft, solid = kindSet(KIND.solid, KIND.bush), spread = createSpread({ draft, joins: solid, isWide: true });
  const hasDots = draft.looks.some((look) => look.surface === SURFACE.forestFloor);
  const isDot = (piece: Int32Array): boolean => hasDots && piece.length <= DOT.most && piece.every((at) => (draft.entries[at] ?? 0) >= DOT.first && (draft.entries[at] ?? 0) <= DOT.last);
  let isSeeded = false, isSpread = false;
  const markSmall = (): void => {
    for (let at = 0; at < kinds.length; at += 1) {
      if (kinds[at] !== KIND.solid || spread.reached[at]) continue;
      const piece = spread.pieceFrom(at);
      if (piece.length <= SMALL_THING_PX) for (const own of piece) kinds[own] = isDot(piece) ? KIND.grass : KIND.detail;
    }
  };
  return () => {
    if (!isSeeded) {
      addKnownRim(draft, spread, solid);
      seedBig(draft, spread, solid);
      isSeeded = true;
      return false;
    }
    if (isSpread) {
      markSmall();
      return true;
    }
    isSpread = spread.goOn(PIXELS_PER_STEP);
    return false;
  };
};

export { partThings };
