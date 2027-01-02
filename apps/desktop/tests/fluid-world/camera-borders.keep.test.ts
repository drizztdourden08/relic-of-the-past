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

// No way leads over these, and still the view goes on: the grove, the rim of the Lost Woods, the river east
// of Kakariko, the land west and south of the Eastern Palace, and the same places of the Dark World.
const OPENED = [0x222a, 0x2a2b, 0x000a, 0x1011, 0x404a, 0x5051, 0x181a, 0x1a22, 0x1b22, 0x585a, 0x5a62, 0x1e25, 0x2e2f, 0x5e65, 0x6e6f];
// The desert, the castle and their dark twins, seen past the corner they share with another area.
const HIDDEN_AT_A_CORNER = [0x2a30, 0x6a70, 0x121b, 0x525b];

it('keeps every crossing and the named views open, and hides what only touches at a corner', () => {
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
  for (const pair of OPENED) closed.delete(pair);
  for (const pair of HIDDEN_AT_A_CORNER) closed.add(pair);
  expect(CLOSED_BORDERS).toEqual(closed);
});
