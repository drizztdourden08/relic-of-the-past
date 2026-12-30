/* @layer renderer-hud @kind logic */
import type { HudMenuData, HudMenuEntry } from '@rotp/hud';
import { flag } from './flag';
import { MAP_RECORD } from './menu-data.constants';
import { ACTION_ROLE, CANCEL_ROLE, MAP_ROLE, ROLES } from './menu-roles.constants';
import { slotOf } from './slot-of';
import { spriteOf } from './sprite-of';
import type { MenuSource } from './menu-data.type';

const pictureOf = (id: string, game: MenuSource['game'], sword: string): string => {
  if (id === MAP_ROLE) return spriteOf(MAP_RECORD);
  const isWithSword = !Object.values(game.assignments).some(({ kind }) => kind === 'cancel');
  return id === CANCEL_ROLE && isWithSword ? sword : '';
};

const roleEntries = ({ game, i18n }: MenuSource, lists: HudMenuData['lists']): HudMenuEntry[] => {
  const sword = lists.gear?.find(({ id }) => id === 'sword');
  return ROLES.map(({ id, name, text }) => ({
    id,
    numbers: { owned: 1, action: flag(id === ACTION_ROLE), slot: slotOf(game, 'roles', id) },
    texts: {
      name: i18n.text(name), text: i18n.text(text), group: '',
      picture: pictureOf(id, game, sword?.texts.picture ?? ''),
    },
  }));
};

export { roleEntries };
