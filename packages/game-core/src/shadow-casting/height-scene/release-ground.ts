/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { groundColored } from './ground-colored';
import { OVERLAP_PX } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';
import { objectEdges } from './object-edges';

const releaseGround = (draft: SceneDraft, { entries, palette }: AreaPixels, ground: ReadonlySet<number>): void => {
  const { width, footing, rise, normalX, normalY, leaves } = draft;
  const wanted = groundColored(palette, ground);
  let edge = objectEdges(footing, entries, { width, wanted, isObject: true });
  for (let round = 0; round < OVERLAP_PX && edge.length > 0; round += 1) {
    for (const cell of edge) for (const values of [footing, rise, normalX, normalY, leaves]) values[cell] = 0;
    const isNext = (cell: number): boolean => (footing[cell] ?? 0) > 0 && wanted[entries[cell] ?? 0] === 1;
    edge = [...new Set(edge.flatMap((cell) => [cell - 1, cell + 1, cell - width, cell + width].filter(isNext)))];
  }
};

export { releaseGround };
