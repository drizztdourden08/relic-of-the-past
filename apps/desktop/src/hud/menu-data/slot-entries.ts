/* @layer renderer-hud @kind logic */
import type { ModernSlot, SlotAssignment } from '@rotp/game-data';
import type { HudMenuData, HudMenuEntry } from '@rotp/hud';
import { translateKeyLabel } from '@app/input/key-label';
import { hudItemOf } from './hud-item-of';
import type { MenuSource } from './menu-data.type';
import { MAP_RECORD } from './menu-data.constants';
import { EMPTY } from './slot-entries.constants';
import { spriteOf } from './sprite-of';

const itemHeld = (hudItem: number, lists: HudMenuData['lists']): HudMenuEntry | undefined => {
  const same = [...(lists.items ?? []), ...(lists.medallions ?? []), ...(lists.bottles ?? [])]
    .filter(({ id }) => hudItemOf('items', id) === hudItem);
  return same.find(({ numbers, apart }) => numbers.owned === 1 && !apart)
    ?? same.find(({ numbers }) => numbers.owned === 1) ?? same[0];
};

const heldBy = (
  target: SlotAssignment | undefined,
  { i18n }: MenuSource,
  lists: HudMenuData['lists'],
): Pick<HudMenuEntry, 'numbers' | 'texts'> => {
  if (!target || target.kind === 'none') return EMPTY;
  if (target.kind === 'action') {
    return { numbers: { owned: 1, action: 1 }, texts: { ...EMPTY.texts, name: i18n.t('profiles:controls.assignment.action') } };
  }
  if (target.kind === 'sword') return lists.gear?.find(({ id }) => id === 'sword') ?? EMPTY;
  if (target.kind === 'cancel') {
    return { numbers: { owned: 1 }, texts: { ...EMPTY.texts, name: i18n.t('profiles:controls.assignment.cancel') } };
  }
  if (target.kind === 'map') {
    return { numbers: { owned: 1 }, texts: { ...EMPTY.texts, name: i18n.t('profiles:controls.assignment.map'), picture: spriteOf(MAP_RECORD) } };
  }
  return itemHeld(target.hudItem, lists) ?? EMPTY;
};

const slotEntry = (slot: ModernSlot, source: MenuSource, lists: HudMenuData['lists']): HudMenuEntry => {
  const { numbers, texts } = heldBy(source.game.assignments[slot.index], source, lists);
  return {
    id: `slot-${slot.index}`,
    numbers: { ...numbers, slot: slot.index },
    texts: { ...texts, button: translateKeyLabel(slot.label, source.i18n.t) },
  };
};

const slotEntries = (source: MenuSource, lists: HudMenuData['lists']): HudMenuEntry[] =>
  source.game.slots.map((slot) => slotEntry(slot, source, lists));

export { slotEntries };
