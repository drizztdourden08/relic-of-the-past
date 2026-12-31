/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { createSpread } from './create-spread';
import { eachInTile } from './each-in-tile';
import { KIND, PIXELS_PER_STEP } from './ground-kinds.constants';
import type { KindsDraft, KindsStep } from './ground-kinds.type';
import { kindSet } from './kind-set';
import { addKnownRim } from './known-rim';

const joinLand = (draft: KindsDraft): KindsStep => {
  const { kinds, looks, cols, width } = draft, soft = kindSet(KIND.grass, KIND.shade, KIND.edge, KIND.tall, KIND.stub);
  const spread = createSpread({ draft, joins: soft, isWide: false });
  const isMeadow = (cell: number): boolean => looks[cell]?.isMeadow === true;
  const isInner = (cell: number): boolean => [cell, cell - 1, cell + 1, cell - cols, cell + cols].every(isMeadow);
  const seedTile = (cell: number): void => {
    if (!isInner(cell)) {
      eachInTile(cell, draft, (at) => { if (kinds[at] !== KIND.shade) spread.add(at); });
      return;
    }
    const corner = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    for (let row = 0; row < TILE_PX; row += 1) spread.reached.fill(1, corner + row * width, corner + row * width + TILE_PX);
  };
  const close = (): void => {
    for (let at = 0; at < kinds.length; at += 1) if (soft[kinds[at] ?? 0] && !spread.reached[at]) kinds[at] = kinds[at] === KIND.grass ? KIND.bush : KIND.solid;
  };
  let isSeeded = false, isSpread = false;
  return () => {
    if (!isSeeded) {
      addKnownRim(draft, spread, soft);
      for (const [cell, { isOpen }] of looks.entries()) if (isOpen) seedTile(cell);
      isSeeded = true;
      return false;
    }
    if (isSpread) {
      close();
      return true;
    }
    isSpread = spread.goOn(PIXELS_PER_STEP);
    return false;
  };
};

export { joinLand };
