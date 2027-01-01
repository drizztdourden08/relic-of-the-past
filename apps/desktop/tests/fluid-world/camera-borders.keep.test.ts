/* @layer test @kind test */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import type { AtlasFile, AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import { CLOSED_BORDERS } from '@app/game/fluid/fluid-borders.constants';
import { REPO_ROOT } from '../repo-root';

const touches = (a: AtlasPlaceRecord, b: AtlasPlaceRecord): boolean => {
  const [ax, ay] = a.origin, [bx, by] = b.origin;
  const aEndX = ax + a.span * 8, aEndY = ay + a.span * 8, bEndX = bx + b.span * 8, bEndY = by + b.span * 8;
  return ((aEndX === bx || bEndX === ax) && ay < bEndY && by < aEndY)
    || ((aEndY === by || bEndY === ay) && ax < bEndX && bx < aEndX);
};

it('keeps atlas crossings and the grove views open, and hides the mismatched desert corner', () => {
  const closed = new Set<number>();
  for (const world of ['light-world', 'dark-world']) {
    const path = join(REPO_ROOT, 'packages/game-data/data/world-atlas', world + '.json');
    const { places } = JSON.parse(readFileSync(path, 'utf8')) as AtlasFile;
    for (const [from, a] of Object.entries(places)) for (const [to, b] of Object.entries(places)) {
      const first = Number(from.split(':')[1]), second = Number(to.split(':')[1]);
      if (first >= second || !touches(a, b)) continue;
      const crosses = (record: AtlasPlaceRecord, id: string): boolean => record.ways.some((way) => way.kind === 'border' && way.to === id);
      if (!crosses(a, to) && !crosses(b, from)) closed.add((first << 8) | second);
    }
  }
  // The grove can see its unwalkable north/east borders. The desert's
  // northeast corner is visible diagonally from the grove through two open sides.
  closed.delete(0x222a);
  closed.delete(0x2a2b);
  closed.add(0x2a30);
  expect(CLOSED_BORDERS).toEqual(closed);
});
