/* @layer renderer-app @kind logic */
import { devMemory, readBirdMap, readLiveSprites } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { LINK_RAM } from './link-bytes.constants';
import { POSE_SCENES, SCENE_SPRITES } from './scene-text.constants';
import { showsPickup } from './shows-pickup';
import { spriteName } from './sprite-name';

const heldBy = (core: DevCore): string | null => {
  if (readBirdMap(core)) return null;
  const pose = POSE_SCENES[devMemory.read(core, 'ram', LINK_RAM.playerState)];
  if (pose) return pose;
  if (showsPickup(core)) return 'the item he picked up';
  if (devMemory.read(core, 'ram', LINK_RAM.immobile) === 0) return null;
  const sprites = readLiveSprites(core);
  const actor = sprites.find(({ type }) => SCENE_SPRITES.has(type));
  return actor ? `the scene of ${spriteName(actor.type) ?? 'a character'}` : 'a scene';
};

export { heldBy };
