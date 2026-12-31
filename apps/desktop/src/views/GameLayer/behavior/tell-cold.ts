/* @layer renderer-components @kind logic */
import { coldShare, weatherNow } from '@rotp/game-core';
import type { SnowView } from '@rotp/game-core';
import { hasWinter } from './has-winter';
import { seasonWanted } from './season-wanted';

const tellCold = (view: SnowView | null): void => {
  if (seasonWanted().setting === 'off') weatherNow.setCold(0);
  else if (view && !view.core.room) weatherNow.setCold(hasWinter(view.core.area) ? coldShare(view.setting) : 0);
};

export { tellCold };
