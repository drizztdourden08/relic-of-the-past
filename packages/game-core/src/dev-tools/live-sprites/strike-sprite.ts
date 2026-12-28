/* @layer bridge-wasm @kind logic */
import { devMemory } from '../dev-memory';
import type { DevCore } from '../dev-tools.type';
import { DYING_FRAMES, DYING_STATE, SPRITE_RAM } from './live-sprites.constants';

const strikeSprite = (core: DevCore, slot: number): void => {
  const write = (address: number, value: number): void => {
    devMemory.write(core, { space: 'ram', address: address + slot }, value);
  };
  write(SPRITE_RAM.health, 0);
  write(SPRITE_RAM.givenDamage, 1);
  write(SPRITE_RAM.state, DYING_STATE);
  write(SPRITE_RAM.dieDelay, DYING_FRAMES);
};

export { strikeSprite };
