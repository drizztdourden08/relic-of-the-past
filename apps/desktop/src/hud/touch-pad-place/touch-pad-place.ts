/* @layer renderer-hud @kind logic */
import { touchZoom } from '@rotp/hud';
import type { HudTouchPad, HudTouchSpot, Rect } from '@rotp/hud';
import { buttonHitBox } from '@rotp/input-mapping';
import { touchBlocks } from './touch-blocks';
import type { TouchFrame, TouchPlaceInput } from './touch-pad-place.type';
import { touchPositionOf } from './touch-position-of';

const freeOf = ({ picture, scale, view, insets, box }: TouchFrame): Rect => {
  const left = Math.max(0, insets.left - picture.x) / scale;
  const top = Math.max(0, insets.top - picture.y) / scale;
  const right = Math.max(0, picture.x + picture.w - (box.width - insets.right)) / scale;
  const bottom = Math.max(0, picture.y + picture.h - (box.height - insets.bottom)) / scale;
  return { x: left, y: top, w: view.w - left - right, h: view.h - top - bottom };
};

const touchPadPlace = (input: TouchPlaceInput): HudTouchPad => {
  const { layout, box, picture, scale, view, slots } = input;
  const spots = layout.buttons.flatMap((button): HudTouchSpot[] => {
    const at = touchPositionOf(button);
    const slot = slots.find(({ position }) => position === at);
    if (!at || !slot) return [];
    const { center, halfW, halfH } = buttonHitBox(button, box);
    return [{
      slot: slot.index, button: button.id, label: button.label,
      x: (center.x - picture.x) / scale, y: (center.y - picture.y) / scale, size: (2 * Math.min(halfW, halfH)) / scale,
    }];
  });
  const blocks = touchBlocks(input).map(({ x, y, w, h }) => (
    { x: (x - picture.x) / scale, y: (y - picture.y) / scale, w: w / scale, h: h / scale }
  ));
  return { spots, blocks, free: freeOf(input), view, zoom: touchZoom(scale) };
};

export { touchPadPlace };
