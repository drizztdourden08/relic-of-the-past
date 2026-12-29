/* @layer renderer-hud @kind logic */
import type { Rect } from '@rotp/hud';
import { buttonHitBox, movementRadiusPx, toPx } from '@rotp/input-mapping';
import type { ActiveTouchLayout } from './touch-pad-place.type';

const movementBlock = ({ layout, box }: ActiveTouchLayout): Rect[] => {
  const { movementType, movements } = layout;
  if (movementType === 'dynamic-stick') return [];
  const middle = toPx(movements[movementType].at, box);
  const radius = movementRadiusPx(layout, box);
  return [{ x: middle.x - radius, y: middle.y - radius, w: radius * 2, h: radius * 2 }];
};

const touchBlocks = (touch: ActiveTouchLayout): Rect[] => [
  ...touch.layout.buttons.map((button) => {
    const { center, halfW, halfH } = buttonHitBox(button, touch.box);
    return { x: center.x - halfW, y: center.y - halfH, w: halfW * 2, h: halfH * 2 };
  }),
  ...movementBlock(touch),
];

export { touchBlocks };
