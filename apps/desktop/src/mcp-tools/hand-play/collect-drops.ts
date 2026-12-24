/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { GONE } from './collect-drops.constants';
import type { CollectRound, DropCase, DropRun, PlaceRound } from './collect-drops.type';
import type { LiveScreen, Pad } from './hand-play.type';
import { placeAtDrops } from './place-at-drops';
import { STOP_TEXTS } from './press-watch.constants';
import { reachText } from './reach-text';
import { walkToDrops } from './walk-to-drops';
import { watchDrops } from './watch-drops';

const missReason = (run: DropRun, item: DropCase, { halt }: PlaceRound): string => {
  if (item.fate === 'gone') return GONE;
  if (item.reason) return item.reason;
  return halt ? `not reached yet: ${STOP_TEXTS[halt]}` : reachText(run, item.drop);
};

const collectDrops = async (core: DevCore, pad: Pad, live: LiveScreen, place: boolean): Promise<CollectRound> => {
  const run: DropRun = { core, live, watch: watchDrops(core, pad, live.key) };
  const halt = await walkToDrops(run);
  const round = halt || !place ? { halt, stranded: null } : await placeAtDrops(run);
  const cases = run.watch.cases.map((item) => ({
    ...item,
    stop: round.halt && item.fate === 'ground' && item.tries === 0 ? round.halt : item.stop,
    reason: item.fate === 'picked' ? undefined : missReason(run, item, round),
  }));
  return {
    drops: cases.map(({ drop, fate, method, stop, reason }) => ({ ...drop, picked: fate === 'picked', method, stop, reason })),
    left: cases.flatMap(({ drop, fate, reason = '' }) => (fate === 'ground' ? [{ ...drop, reason }] : [])),
    stranded: round.stranded,
  };
};

export { collectDrops };
