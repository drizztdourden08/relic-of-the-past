/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import type { TileReq } from '@rotp/game-data';
import { createSeedLedger } from '../flood/area-seeds';
import { overworldOrigin } from '../flood/world-origin';
import { floodOneOverworld } from '../simulator/flood-screen';
import type { ScreenFloodRun } from '../simulator/flood-screen/flood-screen.type';
import { QUARTER_FLOODS } from './hand-play.constants';
import type { QuarterFlood, SpotTest } from './hand-play.type';
import { isReached } from './is-reached';
import { seamLandings } from './seam-landings';

interface QuarterQuery {
  own: number;
  others: readonly number[];
  start: GridPos;
  items: TileReq[];
  canStand: SpotTest;
}

const floodQuarters = ({ own, others, start, items, canStand }: QuarterQuery): QuarterFlood[] => {
  const quarters = [own, ...others];
  const seeds = createSeedLedger();
  const runs = new Map<number, ScreenFloodRun>();
  const waiting = [own];
  const isKnown = (screenIndex: number, { row, col }: GridPos): boolean =>
    isReached(runs.get(screenIndex)?.result.reachable ?? [], row, col);
  for (let turn = 0; turn < QUARTER_FLOODS && waiting.length > 0; turn += 1) {
    const at = waiting.shift() ?? own;
    const [first = start, ...more] = at === own ? [start, ...seeds.list(at)] : seeds.list(at);
    const run = floodOneOverworld(at, items, first, more);
    if (!run) continue;
    runs.set(at, run);
    for (const { screenIndex, tile } of seamLandings({ from: at, quarters, transitions: run.result.transitions, canStand })) {
      if (isKnown(screenIndex, tile) || !seeds.add(screenIndex, tile)) continue;
      if (!waiting.includes(screenIndex)) waiting.push(screenIndex);
    }
  }
  return quarters.map((screenIndex) => ({ screenIndex, origin: overworldOrigin(screenIndex), run: runs.get(screenIndex) ?? null }));
};

export { floodQuarters };
