/* @layer renderer-hud @kind logic */
import type { HudMenuEntry } from '@rotp/hud';
import { buildEntry } from './build-entry';
import { slotOf } from './slot-of';
import { spriteOf } from './sprite-of';
import type { MenuSource } from './menu-data.type';

const passiveEntries = ({ game, i18n }: MenuSource): HudMenuEntry[] => {
  const { boots, flippers, moonPearl } = game.equipment;
  const all = [
    { id: 'boots', owned: boots > 0, picture: spriteOf('item-076') },
    { id: 'flippers', owned: flippers > 0, picture: spriteOf('item-031') },
    { id: 'moon-pearl', owned: moonPearl > 0, picture: spriteOf('item-032') },
    { id: 'half-magic', owned: game.hud.magicLevel > 0, picture: 'receipt-magic-small' },
  ];
  return all.filter(({ owned }) => owned).map(({ id, picture }) =>
    buildEntry({ id, i18n, picture, numbers: { owned: 1, worn: 1, slot: slotOf(game, 'passives', id) } }));
};

export { passiveEntries };
