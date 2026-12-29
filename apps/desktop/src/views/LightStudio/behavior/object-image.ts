/* @layer renderer-components @kind logic */
import type { FoundObject } from '@rotp/game-core';
import { TILE } from '@app/light-editing';
import type { AreaShot } from './light-studio.type';
import { rectImage } from './rect-image';

const objectImage = (shot: AreaShot, { object, x, y }: FoundObject) =>
  rectImage(shot, { x, y, width: object.cols * TILE, height: object.rows * TILE });

export { objectImage };
