/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { BUSH_CONTENTS, BUSH_ENEMIES } from '@rotp/randomizer';
import type { SeedBushes } from '@rotp/randomizer';
import { setSeedTableActive } from '../item-power';
import { BUSH_WAY } from './bushes.constants';

const armBushes = (bushes: SeedBushes | undefined): void => {
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmSetBushSeed', null, ['number'], [bushes?.seed ?? 0]);
  [bushes?.light, bushes?.dark].forEach((rules, world) => {
    const enemies = BUSH_ENEMIES.reduce((mask, { value }, bit) => (rules?.enemies.includes(value) === true ? mask | (1 << bit) : mask), 0);
    mod.ccall('WasmSetBushRules', 'number', ['number', 'number', 'number'], [world, BUSH_WAY[rules?.way ?? 'original'], enemies]);
    mod.ccall('WasmSetBushAmbush', 'number', ['number', 'number'], [world, rules?.ambush ?? 0]);
    BUSH_CONTENTS.forEach(({ value }, content) =>
      mod.ccall('WasmSetBushShare', 'number', ['number', 'number', 'number'], [world, content, rules?.contents[value] ?? 0]));
  });
  setSeedTableActive('bushes', bushes !== undefined);
};

export { armBushes };
