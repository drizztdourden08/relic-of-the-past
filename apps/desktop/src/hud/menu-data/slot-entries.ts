/* @layer renderer-hud @kind logic */
import type { ModernSlot, SlotAssignment } from '@rotp/game-data';
import type { HudMenuData, HudMenuEntry } from '@rotp/hud';
import { translateKeyLabel } from '@app/input/key-label';
import { hudItemOf } from './hud-item-of';
import type { MenuSource } from './menu-data.type';

const EMPTY: Pick<HudMenuEntry, 'numbers' | 'texts'> = {
  numbers: { owned: 0 }, texts: { name: '', text: '', group: '', picture: '' },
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
  const held = [...(lists.items ?? []), ...(lists.medallions ?? []), ...(lists.bottles ?? [])]
    .find(({ id }) => hudItemOf('items', id) === target.hudItem);
  return held ?? EMPTY;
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
