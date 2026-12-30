/* @layer bridge-wasm @kind logic */
import { createSpread } from './create-spread';
import { eachInTile } from './each-in-tile';
import { KIND, PIXELS_PER_STEP, SMALL_THING_PX } from './ground-kinds.constants';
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
  const { kinds } = draft, solid = kindSet(KIND.thing, KIND.bush), spread = createSpread({ draft, joins: solid, isWide: true });
  let isSeeded = false;
  const markSmall = (): void => {
    for (let at = 0; at < kinds.length; at += 1) {
      if (kinds[at] !== KIND.thing || spread.reached[at]) continue;
      const piece = spread.pieceFrom(at);
      if (piece.length <= SMALL_THING_PX) for (const own of piece) kinds[own] = KIND.detail;
    }
  };
  return () => {
    if (!isSeeded) {
      addKnownRim(draft, spread, solid);
      seedBig(draft, spread, solid);
      isSeeded = true;
      return false;
    }
    const isDone = spread.goOn(PIXELS_PER_STEP);
    if (isDone) markSmall();
    return isDone;
  };
};

export { partThings };
