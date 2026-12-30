/* @layer renderer-app @kind logic */
import { devMemory, reassertActiveItem, setActiveItem, wasmHostSetSharedSlot } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { ITEM_Y_RAM } from './ground-items.constants';
import type { ItemPick, Pad } from './hand-play.type';
import { hudItemOf } from './hud-item-of';
import { HUD_MISSED, POUCH_VALUE } from './hud-pick.constants';
import { menuPad } from './menu-pad';
import { showsItem } from './shows-item';

const pickOnHud = async (core: DevCore, pad: Pad, pick: ItemPick): Promise<string | null> => {
  const hudItem = hudItemOf(core, pick);
  const inPouch = POUCH_VALUE[pick.item];
  if (inPouch !== undefined) wasmHostSetSharedSlot(hudItem, inPouch);
  setActiveItem(hudItem);
  reassertActiveItem();
  const isShown = (): boolean => pick.item === 'bottle' || showsItem(core, pick);
  const isPicked = await menuPad.waitFor(pad, () => devMemory.read(core, 'ram', ITEM_Y_RAM) === hudItem && isShown());
  return isPicked ? null : HUD_MISSED;
};

export { pickOnHud };
