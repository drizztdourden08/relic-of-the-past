/* @layer bridge-wasm @kind logic */
import { getModule, setPathView } from '@rotp/game-core';
import { potCells, readStand } from '@app/path-guide';
import { TRIED_WAYS } from './tellers.constants';
import type { FoundWay, TellerRound, TellerSpot } from './tellers.type';

const findWays = async ({ finder }: TellerRound, spots: readonly TellerSpot[]): Promise<readonly FoundWay[]> => {
  const core = getModule();
  if (!core) return [];
  setPathView(core, true);
  const stand = readStand(core);
  if (!stand) return [];
  const asked = spots.filter(({ isOpen }) => isOpen).slice(0, TRIED_WAYS);
  const replies = await Promise.all(asked.map(({ check }) => finder.ask({ ...stand.order, target: check, cells: potCells(check) })));
  return asked.flatMap((spot, at) => {
    const reply = replies[at];
    return reply?.kind === 'leg' && !reply.leg.hasWork ? [{ spot, screens: reply.leg.screens }] : [];
  });
};

export { findWays };
