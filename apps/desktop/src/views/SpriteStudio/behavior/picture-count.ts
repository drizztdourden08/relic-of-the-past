/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { PictureCount } from './picture-count.type';

const pictureCount = (target: SpriteTargetRecord): PictureCount =>
  target.poses.length > 0 ? { count: target.poses.length, tiles: false } : { count: target.cells.length, tiles: true };

export { pictureCount };
