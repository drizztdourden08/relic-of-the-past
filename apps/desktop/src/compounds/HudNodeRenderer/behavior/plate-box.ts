/* @layer renderer-hud @kind logic */
import { NO_PLATE } from './hud-node-style.constants';
import type { PlacedNode } from '@rotp/hud';
import type { PlateBox } from './hud-node-style.type';

const plateBox = (placed: PlacedNode, scale: number): PlateBox => {
  const { node, rect } = placed;
  if (node.kind !== 'element' || node.element.type !== 'spacer' || !node.style) return NO_PLATE;
  return {
    unit: scale,
    css: { width: rect.w * scale, height: rect.h * scale, boxSizing: 'border-box' },
  };
};

export { plateBox };
