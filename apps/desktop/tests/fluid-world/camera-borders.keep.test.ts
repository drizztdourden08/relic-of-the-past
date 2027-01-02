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

const OPENED = [0x222a, 0x2a2b, 0x000a, 0x1011, 0x404a, 0x5051, 0x181a, 0x1a22, 0x1b22, 0x585a, 0x5a62, 0x1e25, 0x2e2f, 0x5e65, 0x6e6f];
const HIDDEN_AT_A_CORNER = [0x2a30, 0x6a70, 0x121b, 0x525b];
const crosses = ({ ways }: AtlasPlaceRecord, id: string): boolean => ways.some((way) => way.kind === 'border' && way.to === id);

const closedOf = (world: string): number[] => {
  const { places } = JSON.parse(readFileSync(join(REPO_ROOT, 'packages/game-data/data/world-atlas', `${world}.json`), 'utf8')) as AtlasFile;
  const all = Object.entries(places).map(([id, record]) => ({ id, record, area: Number(id.split(':')[1]) }));
  return all.flatMap((one) => all
    .filter((other) => one.area < other.area && touches(one.record, other.record) && !crosses(one.record, other.id) && !crosses(other.record, one.id))
    .map((other) => (one.area << 8) | other.area));
};

it('keeps every crossing and the named views open, and hides what only touches at a corner', { tags: ['standard'] }, () => {
  const closed = new Set(['light-world', 'dark-world'].flatMap(closedOf));
  for (const pair of OPENED) closed.delete(pair);
  for (const pair of HIDDEN_AT_A_CORNER) closed.add(pair);
  expect(CLOSED_BORDERS).toEqual(closed);
});
