/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { OUTLINE_PX } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';
import { objectEdges } from './object-edges';

const claimOutlines = (draft: SceneDraft, { entries, isInk }: AreaPixels): void => {
  const { width, footing, rise, normalX, normalY, leaves } = draft;
  const besides = (cell: number): number[] => [cell - 1, cell + 1, cell - width, cell + width];
  let edge = objectEdges(footing, entries, { width, wanted: isInk, isObject: false });
  for (let round = 0; round < OUTLINE_PX && edge.length > 0; round += 1) {
    const claims = edge.map((cell) => ({ cell, from: besides(cell).find((other) => (footing[other] ?? 0) > 0) ?? cell }));
    for (const { cell, from } of claims) for (const values of [footing, rise, normalX, normalY, leaves]) values[cell] = values[from] ?? 0;
    const isNext = (cell: number): boolean => (footing[cell] ?? 0) === 0 && isInk[entries[cell] ?? 0] === 1;
    edge = [...new Set(edge.flatMap((cell) => besides(cell).filter(isNext)))];
  }
};

export { claimOutlines };
