/* @layer renderer-components @kind logic */
import { rectHolds } from './rect-holds';
import type { PlacedNode } from '@rotp/hud';
import type { StagePoint } from './stage-drag.type';

const areaOf = (placed: PlacedNode): number => placed.rect.w * placed.rect.h;

const containerUnder = (
  placed: readonly PlacedNode[], point: StagePoint, skipped: ReadonlySet<string>,
): PlacedNode | null => {
  const hits = placed.filter((entry) =>
    entry.node.kind === 'container' && !skipped.has(entry.id) && rectHolds(entry.rect, point));
  return hits.reduce<PlacedNode | null>(
    (best, entry) => (best && areaOf(best) <= areaOf(entry) ? best : entry),
    null,
  );
};

export { containerUnder };
