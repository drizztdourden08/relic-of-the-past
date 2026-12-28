/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import type { DevToolResult } from '../dev-tools/dev-tools.type';
import { ITEM_SLOTS, ITEM_Y_RAM } from './ground-items.constants';
import { DIRECTION_OPTIONS } from './hand-play.constants';
import { itemCounters } from './item-counters';
import { itemMiss } from './item-miss';
import { itemRefusal } from './item-refusal';
import { ITEM_NAMES, SELECTED_ONLY } from './item-use-tool.constants';
import type { ItemPads, ItemReport, NamedItem } from './play-named-item.type';
import { passFade } from './pass-fade';
import { playButton } from './play-button';
import { selectItem } from './select-item';

const unknownItem = (item: string): DevToolResult => {
  const nearMatches = ITEM_NAMES.filter((name) => item !== '' && (name.includes(item) || item.includes(name)));
  return { ok: false, error: `unknown item "${item}": use one of ${ITEM_NAMES.join(', ')}`, nearMatches };
};

const playNamedItem = async (core: DevCore, { menu, play }: ItemPads, order: NamedItem): Promise<ItemReport> => {
  const item = order.item.toLowerCase();
  const slot = ITEM_SLOTS[item];
  if (slot === undefined) return unknownItem(item);
  await passFade(core, menu);
  const refusal = await selectItem(core, menu, { item, slot }) ?? itemRefusal(core, item);
  if (refusal) return { ok: false, error: refusal, item, selectedSlot: devMemory.read(core, 'ram', ITEM_Y_RAM) };
  if (menu.isOutOfTime()) return { ok: false, error: SELECTED_ONLY, partial: true, item, selectedSlot: slot };
  const direction = DIRECTION_OPTIONS.find(({ value }) => value === order.direction)?.value;
  const { frames, then } = order;
  const before = itemCounters(core, item);
  const end = await playButton({ core, pad: play, play: { direction, button: 'Y', frames, idle: then } });
  const miss = itemMiss(end);
  const result = {
    item, slot, direction: direction ?? null, frames, then, ran: end.ran, interrupted: end.stop,
    partial: end.stop === 'time-limit', before, after: itemCounters(core, item),
  };
  return miss === null ? { ok: true, ...result } : { ok: false, error: miss, ...result };
};

export { playNamedItem };
