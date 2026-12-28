/* @layer renderer-hud @kind logic */
import type { HudMenuData, HudMenuEntry } from '@rotp/hud';
import { flag } from './flag';
import { ACTION_ROLE, CANCEL_ROLE, ROLES } from './menu-roles.constants';
import { slotOf } from './slot-of';
import type { MenuSource } from './menu-data.type';

const roleEntries = ({ game, i18n }: MenuSource, lists: HudMenuData['lists']): HudMenuEntry[] => {
  const sword = lists.gear?.find(({ id }) => id === 'sword');
  return ROLES.map(({ id, name, text }) => ({
    id,
    numbers: { owned: 1, action: flag(id === ACTION_ROLE), slot: slotOf(game, 'roles', id) },
    texts: {
      name: i18n.text(name), text: i18n.text(text), group: '',
      picture: id === CANCEL_ROLE ? sword?.texts.picture ?? '' : '',
    },
  }));
};

export { roleEntries };
