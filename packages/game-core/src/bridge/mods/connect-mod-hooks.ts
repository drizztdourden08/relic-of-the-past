/* @layer packages @kind logic */
import type { EmscriptenModule } from '../../types';
import { connectedSprites } from './connected-sprites';
import type { ModHooks } from './mod-hooks.type';

const setSprite = (mod: EmscriptenModule, type: number, on: boolean): void => {
  mod.ccall('WasmSetModSprite', null, ['number', 'number'], [type, on ? 1 : 0]);
};

const connectModHooks = (mod: EmscriptenModule, { hooks, sprites, answer }: ModHooks): void => {
  const before = connectedSprites.get(mod) ?? [];
  mod.onModHook = answer;
  mod.ccall('WasmSetModHooks', null, ['number'], [hooks]);
  before.filter((type) => !sprites.includes(type)).forEach((type) => { setSprite(mod, type, false); });
  sprites.filter((type) => !before.includes(type)).forEach((type) => { setSprite(mod, type, true); });
  connectedSprites.set(mod, sprites);
};

export { connectModHooks };
