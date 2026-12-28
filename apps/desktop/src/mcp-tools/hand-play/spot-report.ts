/* @layer renderer-app @kind logic */
import { chestRevealer } from '@rotp/navigation';
import type { WayBlocker } from '@rotp/navigation';
import type { LiveScreen } from './hand-play.type';
import type { CheckSpot } from './screen-checks.type';

interface SpotReport extends Pick<CheckSpot, 'tile' | 'position' | 'floor' | 'reachable' | 'note' | 'dig'> {
  hiddenUntil?: string;
  inTheWay?: readonly WayBlocker[];
}

const NOT_SHOWN = 'the room shows it';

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
