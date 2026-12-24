/* @layer renderer-app @kind logic */
import { GONE } from './collect-drops.constants';
import type { CollectRound } from './collect-drops.type';
import { PLACE_HINT } from './hand-play.constants';
import { WALK_ON_HINT } from './time-budget.constants';

const collectMissText = ({ drops, stranded }: CollectRound, isPlaced: boolean, isPartial: boolean): string => {
  const missed = drops.filter(({ picked }) => !picked);
  const list = missed.map(({ kind, world, reason }) => `${kind} at ${world.x},${world.y}: ${reason}`);
  const isOutOfReach = !isPlaced && missed.some(({ stop, reason }) => stop === 'no-path' && reason !== GONE);
  return [
    ...(missed.length > 0 ? [`${missed.length} of ${drops.length} drop(s) not picked up. ${list.join('; ')}`] : []),
    ...(isOutOfReach ? [`${PLACE_HINT} for what lies out of walking reach`] : []),
    ...(isPartial ? [WALK_ON_HINT] : []),
    ...(stranded ? [`Link still stands at the drop, where he cannot walk back from (${stranded.reason}): play on until `
      + `rotp_wait_until play holds, then call rotp_walk_to with ${stranded.home.x},${stranded.home.y} and place:true`] : []),
  ].join('. ');
};

export { collectMissText };
