/* @layer shared-game @kind logic */
import { REPLACEMENT_FILLER } from '../pool/balance-filler.constants';
import { worldDungeonOf } from '../world-dungeon';
import { PALACE_DUNGEON, PALACE_LOCATIONS, PALACE_SWORDS } from './four-sword-palace.constants';
import type { ItemKey } from '../item-ids';
import type { World } from '../world.type';

const palacePoolItems = (world: World): ItemKey[] => {
  if (world.options.fourSwordPalace !== true) return [];
  const { map, compass } = worldDungeonOf(PALACE_DUNGEON);
  const dungeonItems = [map, compass].filter((item) => item !== null).length;
  const filler = Array.from({ length: PALACE_LOCATIONS.size - PALACE_SWORDS.length - dungeonItems }, () => REPLACEMENT_FILLER);
  return [...PALACE_SWORDS, ...filler];
};

export { palacePoolItems };
