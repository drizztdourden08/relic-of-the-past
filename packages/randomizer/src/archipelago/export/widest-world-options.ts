/* @layer shared-game @kind logic */
import { VANILLA_MEDALLIONS } from '../../world/item-groups';
import { capacityPondSpots } from '../../world/capacity/capacity-spots';
import { POND_EXTRA_LOCATIONS, POND_PRIZE_LOCATIONS } from '../../world/pond/pond-rungs';
import { LOGIC_TRICKS } from '../../world/tricks';
import { MINIGAME_PLACES } from '../../world/minigames/places';
import { minigameWorldOf } from '../../world/minigames/world-part';
import { WIDEST_GOAL } from '../../world/goal';
import { WIDEST_FLYING, WIDEST_GBA, WIDEST_SHOP_SCOPE, WIDEST_STORY_GATES } from './widest-world.constants';
import type { WorldOptions } from '../../world/world.type';

const widestWorldOptions = (): WorldOptions => ({
  keyDropShuffle: true,
  medallions: { ...VANILLA_MEDALLIONS },
  pondLocations: [...POND_EXTRA_LOCATIONS, ...capacityPondSpots()],
  pondPrizeLocations: POND_PRIZE_LOCATIONS,
  shops: WIDEST_SHOP_SCOPE,
  fourSwordPalace: true,
  kakarikoPainting: true,
  goal: WIDEST_GOAL,
  storyGates: WIDEST_STORY_GATES,
  flying: WIDEST_FLYING,
  gba: WIDEST_GBA,
  tricks: LOGIC_TRICKS,
  minigames: { ...minigameWorldOf(''), present: MINIGAME_PLACES.flatMap(({ locations }) => locations) },
});

export { widestWorldOptions };
