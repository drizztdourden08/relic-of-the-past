/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { BOTTLE_CONTENTS } from './bottle-state.constants';
import { BOTTLES_RAM } from './item-menu.constants';
import { LINK_RAM } from './link-bytes.constants';

const bottleState = (core: DevCore): { index: number; content: string } => {
  const index = devMemory.read(core, 'ram', LINK_RAM.bottleIndex);
  const value = index === 0 ? 0 : devMemory.read(core, 'ram', BOTTLES_RAM + index - 1);
  return { index, content: BOTTLE_CONTENTS[value] ?? `unknown ${value}` };
};

export { bottleState };
