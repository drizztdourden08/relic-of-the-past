/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { BOTTLE_CONTENTS, USELESS_BOTTLES } from './bottle-state.constants';
import type { ItemPick } from './hand-play.type';
import { HUD_BOTTLES, HUD_SHOVEL } from './hud-pick.constants';
import { BOTTLE_COUNT, BOTTLES_RAM } from './item-menu.constants';
import { LINK_RAM } from './link-bytes.constants';

const isUseful = (value: number): boolean => value !== 0 && !USELESS_BOTTLES.includes(BOTTLE_CONTENTS[value] ?? '');

const bottleInUse = (core: DevCore): number => {
  const bottles = [...devMemory.readRange(core, 'ram', BOTTLES_RAM, BOTTLE_COUNT)];
  const chosen = devMemory.read(core, 'ram', LINK_RAM.bottleIndex) - 1;
  if (isUseful(bottles[chosen] ?? 0)) return chosen;
  const useful = bottles.findIndex(isUseful);
  return useful < 0 ? bottles.findIndex((value) => value !== 0) : useful;
};

const hudItemOf = (core: DevCore, { item, slot }: ItemPick): number => {
  if (item === 'bottle') return HUD_BOTTLES + bottleInUse(core);
  return item === 'shovel' ? HUD_SHOVEL : slot;
};

export { hudItemOf };
