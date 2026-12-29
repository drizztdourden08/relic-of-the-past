/* @layer renderer-components @kind logic */
import type { ShadowPart } from '@rotp/game-core';
import type { PixelRect } from '@app/light-editing';
import type { PartHandle } from './light-studio.type';

const partHandles = ({ x, y, width, height }: PixelRect, part: ShadowPart): PartHandle[] => {
  const middle = x + width / 2, right = x + width, bottom = y + height;
  const corners: PartHandle[] = [
    { id: 'nw', x, y }, { id: 'n', x: middle, y }, { id: 'ne', x: right, y }, { id: 'w', x, y: y + height / 2 }, { id: 'e', x: right, y: y + height / 2 },
    { id: 'sw', x, y: bottom }, { id: 's', x: middle, y: bottom }, { id: 'se', x: right, y: bottom },
  ];
  if (part.shape === 'flat' || part.shape === 'upright') return corners;
  return [...corners, { id: 'front', x: x + width * 0.75, y: bottom - part.front }];
};

export { partHandles };
