/* @layer bridge-wasm @kind logic */
import { devTeleport, readPlacedSprites } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { BELOW_SPRITE, WAKE_FRAMES } from './sprite-preview.constants';

const wakeSprite = (module: EmscriptenModule, types: readonly number[]): void => {
  const here = devTeleport.playState(module);
  const asleep = readPlacedSprites(module, here).find(({ type }) => types.includes(type));
  if (!asleep) return;
  const { x, y } = asleep.world;
  const beside = { x: x - here.areaOrigin.x, y: y - here.areaOrigin.y + BELOW_SPRITE };
  const { ok, suggestion } = devTeleport.placeLink(module, beside);
  if (!ok && suggestion) devTeleport.placeLink(module, suggestion);
  devTeleport.runFrames(module, WAKE_FRAMES);
};

export { wakeSprite };
