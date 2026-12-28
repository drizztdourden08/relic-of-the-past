/* @layer renderer-hud @kind logic */
import type { HudNode } from '@rotp/hud';
import { isDrawnBox } from './is-drawn-box';

const shadesItsArt = (node: HudNode): boolean => {
  const { style } = node;
  if (!style) return false;
  if (style.picture) return true;
  return node.kind === 'element' && node.element.type !== 'spacer' && !isDrawnBox(style);
};

export { shadesItsArt };
