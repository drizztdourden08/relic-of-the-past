/* @layer renderer-app @kind logic */
import { devMemory, readBirdMap } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { EFFECT_SLOTS, EFFECT_TYPES_RAM } from '../hand-play.constants';
import { LINK_RAM } from '../link-bytes.constants';
import { BIRD_EFFECT, MAP_PICKED_STATE, MAP_STATE_RAM } from './fly.constants';
import type { FlyStage } from './fly.type';

const flyStage = (core: DevCore): FlyStage => {
  const map = readBirdMap(core);
  if (map) {
    if (map.selecting) return 'map';
    return devMemory.read(core, 'ram', MAP_STATE_RAM) >= MAP_PICKED_STATE ? 'lands' : 'map-opens';
  }
  const effects = devMemory.readRange(core, 'ram', EFFECT_TYPES_RAM, EFFECT_SLOTS);
  return effects.includes(BIRD_EFFECT) || devMemory.read(core, 'ram', LINK_RAM.immobile) !== 0 ? 'bird' : 'ground';
};

export { flyStage };
