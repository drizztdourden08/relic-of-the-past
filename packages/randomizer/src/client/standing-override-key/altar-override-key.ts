/* @layer bridge-wasm @kind logic */
import { getScreen } from '@rotp/game-data';
import { ALTAR_SPRITE, ALTAR_VANILLA_ITEM_IDS, HALF_ANY } from './standing-override-key.constants';
import type { CheckRecord } from '@rotp/game-data';
import type { StandingOverrideTarget } from '../../standing-overrides/standing-overrides.type';

const altarOverrideKeyOf = (check: CheckRecord): StandingOverrideTarget | null => {
  const vanillaItem = check.vanillaItemIds[0];
  if (vanillaItem === undefined || !ALTAR_VANILLA_ITEM_IDS.has(vanillaItem) || check.screenId === undefined) return null;
  const screen = getScreen(check.screenId);
  if (screen.kind !== 'interior' || screen.gameId.roomIndex === undefined) return null;
  return { area: screen.gameId.roomIndex, indoors: true, sprite: ALTAR_SPRITE, half: HALF_ANY };
};

export { altarOverrideKeyOf };
