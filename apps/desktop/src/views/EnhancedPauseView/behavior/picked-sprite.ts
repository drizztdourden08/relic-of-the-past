/* @layer renderer-hud @kind logic */
import { ITEM_SLOT_COUNT } from '@rotp/game-data';
import type { BrowsingView, GearModel, ItemModel } from '../EnhancedPauseView.type';

const gearSprite = ({ section, cursor }: BrowsingView, gear: GearModel): string | null => {
  if (section === 'passive') return gear.passives[cursor]?.sprite ?? null;
  return gear.ladders.find((ladder) => ladder.section === section)?.cells[cursor]?.sprite ?? null;
};

const pickedSprite = (visible: BrowsingView, items: ItemModel, gear: GearModel): string | null => {
  if (!visible.assigning) return null;
  if (visible.screen === 'gear') return gearSprite(visible, gear);
  const index = visible.section === 'bottles' ? ITEM_SLOT_COUNT + visible.cursor : visible.cursor;
  return items.cells[index]?.sprite ?? null;
};

export { pickedSprite };
