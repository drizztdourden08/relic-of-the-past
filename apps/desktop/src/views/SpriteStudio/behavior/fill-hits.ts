/* @layer renderer-components @kind logic */
import { hitPicture } from './hit-picture';
import type { PictureHit, PictureLayout, PicturePoint, StudioArt } from './studio-art.type';

const STEPS: readonly PicturePoint[] = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];

const valueAt = (art: StudioArt, hit: PictureHit | null): number => (hit ? art.cells[hit.cell]?.[hit.index] ?? 0 : -1);

const inside = (layout: PictureLayout, point: PicturePoint): boolean =>
  point.x >= 0 && point.y >= 0 && point.x < layout.width && point.y < layout.height;

const fillHits = (layout: PictureLayout, art: StudioArt, start: PicturePoint): PictureHit[] => {
  const wanted = valueAt(art, hitPicture(layout, art, start));
  if (wanted < 0) return [];
  const seen = new Set<number>([start.y * layout.width + start.x]);
  const queue: PicturePoint[] = [start];
  const hits: PictureHit[] = [];
  while (queue.length > 0) {
    const point = queue.pop() as PicturePoint;
    const hit = hitPicture(layout, art, point);
    if (!hit || valueAt(art, hit) !== wanted) continue;
    hits.push(hit);
    for (const step of STEPS) {
      const next = { x: point.x + step.x, y: point.y + step.y };
      const key = next.y * layout.width + next.x;
      if (inside(layout, next) && !seen.has(key)) {
        seen.add(key);
        queue.push(next);
      }
    }
  }
  return hits;
};

export { fillHits };
