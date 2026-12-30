/* @layer renderer-components @kind logic */
import type { LiveSeason, SeasonSetting } from '@rotp/game-core';
import { effectsRest } from '@app/game/picture-swap';
import { seasonWanted } from './season-wanted';

const askedSeason = (live: Pick<LiveSeason, 'rest'>): SeasonSetting => {
  const setting = seasonWanted();
  if (setting === 'off') live.rest();
  return effectsRest() ? 'off' : setting;
};

export { askedSeason };
