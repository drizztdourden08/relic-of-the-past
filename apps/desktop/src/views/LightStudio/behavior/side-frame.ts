/* @layer renderer-components @kind logic */
import type { ShadowPart } from '@rotp/game-core';
import { SIDE_MARGIN, SIDE_SMALLEST } from '../LightStudio.constants';
import type { SideFrame } from './light-studio.type';
import { sideShape } from './side-shape';

const sideFrame = (part: ShadowPart, size: { width: number; height: number }): SideFrame => {
  const points = sideShape(part);
  const wide = Math.max(SIDE_SMALLEST, ...points.map(({ back }) => back)) + SIDE_MARGIN * 2;
  const tall = Math.max(SIDE_SMALLEST, ...points.map(({ up }) => up)) + SIDE_MARGIN * 2;
  const scale = Math.min(size.width / wide, size.height / tall);
  return {
    points, scale, left: (size.width - wide * scale) / 2 + SIDE_MARGIN * scale,
    ground: (size.height + tall * scale) / 2 - SIDE_MARGIN * scale, long: (wide - SIDE_MARGIN * 2) * scale,
  };
};

export { sideFrame };
