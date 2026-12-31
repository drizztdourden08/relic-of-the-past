/* @layer renderer-components @kind logic */
import type { LiveSeason } from '@rotp/game-core';
import { effectsRest } from '@app/game/picture-swap';
import { seasonWanted } from './season-wanted';
import type { WantedSeason } from './useSeasons.type';

const askedSeason = (live: Pick<LiveSeason, 'rest'>): WantedSeason => {
  const wanted = seasonWanted();
  if (wanted.setting === 'off') live.rest();
  return effectsRest() ? { ...wanted, setting: 'off' } : wanted;
};

export { askedSeason };
