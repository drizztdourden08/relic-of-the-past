/* @layer renderer-hud @kind logic */
import type { HudMenuEntry } from '@rotp/hud';
import { buildEntry } from './build-entry';
import { flag } from './flag';
import { GLOVE_RECORDS } from './menu-data.constants';
import { slotOf } from './slot-of';
import { spriteOf } from './sprite-of';
import type { MenuSource } from './menu-data.type';

const gloveEntries = ({ game, i18n }: MenuSource): HudMenuEntry[] => GLOVE_RECORDS.map((record, index) => {
  const id = `glove-${index + 1}`;
  return buildEntry({
    id, i18n, picture: spriteOf(record),
    numbers: {
      owned: flag(game.equipment.gloves > index), worn: flag(game.equipment.gloves === index + 1),
      tier: index + 1, slot: slotOf(game, 'gloves', id),
    },
  });
});

export { gloveEntries };
