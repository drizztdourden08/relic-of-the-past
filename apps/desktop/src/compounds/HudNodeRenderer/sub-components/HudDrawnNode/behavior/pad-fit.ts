/* @layer renderer-hud @kind logic */
import type { Rect } from '@rotp/hud';
import { PAD_SHAPES } from '@app/input/pad-art';
import type { PadLook } from '@app/input/pad-art';
import type { PadFit } from './leader-points.type';

const padFit = (rect: Rect, look: PadLook): PadFit => {
  const { box } = PAD_SHAPES[look];
  const unit = Math.min(rect.w / box.w, rect.h / box.h);
  const left = rect.x + (rect.w - box.w * unit) / 2;
  return {
    x: left - box.x * unit,
    y: rect.y + (rect.h - box.h * unit) / 2 - box.y * unit,
    unit,
    left,
    right: left + box.w * unit,
  };
};

export { padFit };
