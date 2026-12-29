/* @layer renderer-hud @kind logic */
import { getProfileId, isTrueQuarterMagic, ownedMax, sessionGateArmed, wantedActiveItem } from '@rotp/game-core';
import type { MenuCore } from '@rotp/stream-views';
import { acquiredNow, isMushroomHeld } from '@app/game/acquired-items';
import { playMinutes } from '@app/game/session-tracker';

const menuCoreNow = (fileNumber: number): Omit<MenuCore, 'menuState'> => ({
  wantedItem: wantedActiveItem(),
  ownedMax: ownedMax(),
  prizeShuffle: sessionGateArmed('prizeShuffle'),
  isTrueQuarter: isTrueQuarterMagic(),
  playMinutes: playMinutes(getProfileId()),
  mushroomHeld: isMushroomHeld(),
  acquired: acquiredNow(fileNumber),
});

export { menuCoreNow };
