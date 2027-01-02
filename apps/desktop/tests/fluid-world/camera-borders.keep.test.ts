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

const crosses = ({ ways }: AtlasPlaceRecord, id: string): boolean => ways.some((way) => way.kind === 'border' && way.to === id);

const closedOf = (world: string): number[] => {
  const { places } = JSON.parse(readFileSync(join(REPO_ROOT, 'packages/game-data/data/world-atlas', `${world}.json`), 'utf8')) as AtlasFile;
  const all = Object.entries(places).map(([id, record]) => ({ id, record, area: Number(id.split(':')[1]) }));
  return all.flatMap((one) => all
    .filter((other) => one.area < other.area && touches(one.record, other.record) && !crosses(one.record, other.id) && !crosses(other.record, one.id))
    .map((other) => (one.area << 8) | other.area));
};

it('keeps atlas crossings and the grove views open, and hides the mismatched desert corner', { tags: ['standard'] }, () => {
  const closed = new Set(['light-world', 'dark-world'].flatMap(closedOf));
  closed.delete(0x222a);
  closed.delete(0x2a2b);
  closed.add(0x2a30);
  expect(CLOSED_BORDERS).toEqual(closed);
});
