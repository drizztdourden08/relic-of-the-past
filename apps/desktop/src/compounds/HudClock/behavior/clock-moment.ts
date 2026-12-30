/* @layer renderer-hud @kind logic */
import { nightShare, skyWay } from '@rotp/game-core';
import { DUSK_REACH, SUNDOWN, SUNUP } from '../HudClock.constants';
import type { ClockMoment } from '../HudClock.type';

const clockMoment = (hour: number): ClockMoment => {
  const { isDay, way } = skyWay(hour);
  const toEdge = Math.min(Math.abs(hour - SUNUP), Math.abs(hour - SUNDOWN));
  return { night: nightShare(hour), dusk: Math.max(0, 1 - toEdge / DUSK_REACH), turn: Math.PI * (isDay ? 1 + way : 2 + way) };
};

export { clockMoment };
