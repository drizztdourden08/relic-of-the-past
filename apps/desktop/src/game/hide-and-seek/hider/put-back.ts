/* @layer bridge-wasm @kind logic */
import { getModule, teleportTo } from '@rotp/game-core';
import type { GoodGround } from './hider.type';

const putBack = ({ spot: { place, x, y }, entrance }: GoodGround): boolean => {
  const core = getModule();
  if (!core) return false;
  const screen = place.world === 'indoors' ? `room:${place.screen}:${entrance}` : `overworld:${place.screen}`;
  return teleportTo(core, { screen, x, y, unit: 'world', force: true, layer: place.floor === 0 ? 'upper' : 'lower' }).ok;
};

export { putBack };
