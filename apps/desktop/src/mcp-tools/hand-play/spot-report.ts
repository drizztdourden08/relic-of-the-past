/* @layer renderer-app @kind logic */
import { chestRevealer } from '@rotp/navigation';
import type { LiveScreen } from './hand-play.type';
import { NOT_SHOWN } from './screen-checks.constants';
import type { CheckSpot, SpotReport } from './screen-checks.type';

const spotReport = ({ isHidden, fronts, ...spot }: CheckSpot, { room, obstacles }: LiveScreen, isOpened: boolean): SpotReport => {
  if (isOpened) return spot;
  const inTheWay = spot.reachable || !fronts ? null : obstacles(fronts);
  return {
    ...spot,
    ...(isHidden ? { hiddenUntil: (room && chestRevealer(room)) ?? NOT_SHOWN } : {}),
    ...(inTheWay && inTheWay.length > 0 ? { inTheWay } : {}),
  };
};

export { spotReport };
