/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore, LiveSprite } from '@rotp/game-core';
import { personNamed } from '@app/mods/world/person-named';
import { MOD_PERSON_TYPE, PERSON_MASK, PERSON_RAM } from './live-name.constants';
import { spriteName } from './sprite-name';

const liveName = (core: DevCore, { type, slot }: Pick<LiveSprite, 'type' | 'slot'>): string | null => {
  const named = type === MOD_PERSON_TYPE ? personNamed(devMemory.read(core, 'ram', PERSON_RAM + slot) & PERSON_MASK) : null;
  return named === null ? spriteName(type) : `${named.person} of the mod ${named.mod}`;
};

export { liveName };
