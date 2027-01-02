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

const WORLD_BIT = 0x40;
const MOUNTAIN_AND_DESERT: ReadonlySet<number> = new Set([0x03, 0x05, 0x07, 0x30]);
const CASTLE = 0x1b;
const ABOVE_THE_CASTLE: ReadonlySet<number> = new Set([0x13, 0x14]);
const HIDDEN_AT_A_CORNER = [0x2a30, 0x6a70, 0x121b, 0x525b];
const isStop = (pair: number): boolean => {
  const first = (pair >> 8) & ~WORLD_BIT, second = pair & 0xff & ~WORLD_BIT;
  return MOUNTAIN_AND_DESERT.has(first) || MOUNTAIN_AND_DESERT.has(second) || (second === CASTLE && ABOVE_THE_CASTLE.has(first));
};
const crosses = ({ ways }: AtlasPlaceRecord, id: string): boolean => ways.some((way) => way.kind === 'border' && way.to === id);

const closedOf = (world: string): number[] => {
  const { places } = JSON.parse(readFileSync(join(REPO_ROOT, 'packages/game-data/data/world-atlas', `${world}.json`), 'utf8')) as AtlasFile;
  const all = Object.entries(places).map(([id, record]) => ({ id, record, area: Number(id.split(':')[1]) }));
  return all.flatMap((one) => all
    .filter((other) => one.area < other.area && touches(one.record, other.record) && !crosses(one.record, other.id) && !crosses(other.record, one.id))
    .map((other) => (one.area << 8) | other.area));
};

it('hides land only around the mountain and the desert, and above the castle', { tags: ['standard'] }, () => {
  const closed = new Set(['light-world', 'dark-world'].flatMap(closedOf).filter(isStop));
  for (const pair of HIDDEN_AT_A_CORNER) closed.add(pair);
  expect(CLOSED_BORDERS).toEqual(closed);
});
