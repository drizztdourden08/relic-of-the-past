/* @layer bridge-wasm @kind logic */
import { cheatKillAllEnemies } from '../../cheats/actions/cheat-kill-all-enemies';
import { devMemory } from '../dev-memory';
import type { DevCore } from '../dev-tools.type';
import { IMMUNE_FLAG3, SPRITE_RAM } from './live-sprites.constants';
import { readLiveSprites } from './read-live-sprites';

const killSparingBosses = (core: DevCore): void => {
  const spared = readLiveSprites(core).filter((sprite) => sprite.boss).map(({ slot }) => {
    const address = SPRITE_RAM.flags3 + slot;
    return { address, flags: devMemory.read(core, 'ram', address) };
  });
  const writeFlags = (address: number, flags: number): void => devMemory.write(core, { space: 'ram', address }, flags);
  try {
    spared.forEach(({ address, flags }) => writeFlags(address, flags | IMMUNE_FLAG3));
    cheatKillAllEnemies();
  } finally {
    spared.forEach(({ address, flags }) => writeFlags(address, flags));
  }
};

export { killSparingBosses };
