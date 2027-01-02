/* @layer renderer-components @kind logic */
import type { GroundScene, LiveGround } from '@rotp/game-core';
import type { GroundPicture } from './useHdGround.type';

const followGround = ({ renderer, live }: Pick<GroundPicture, 'renderer' | 'live'>, look: Parameters<LiveGround['follow']>[0]): GroundScene | null => {
  const scene = live.follow(look);
  if (!scene) renderer.prepare(live.coming());
  return scene;
};

export { followGround };
