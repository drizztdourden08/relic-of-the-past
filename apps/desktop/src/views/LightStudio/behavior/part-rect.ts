/* @layer renderer-components @kind logic */
import type { FoundObject, ShadowPart } from '@rotp/game-core';
import { TILE } from '@app/light-editing';
import type { PixelRect } from '@app/light-editing';

const partRect = ({ object, x, y, isMirrored }: FoundObject, part: ShadowPart): PixelRect => ({
  x: x + (isMirrored ? object.cols * TILE - part.x - part.width : part.x), y: y + part.y, width: part.width, height: part.height,
});

export { partRect };
