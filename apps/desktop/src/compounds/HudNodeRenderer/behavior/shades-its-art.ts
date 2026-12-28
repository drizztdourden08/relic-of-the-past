/* @layer renderer-hud @kind logic */
import type { HudNode } from '@rotp/hud';
import { isDrawnBox } from './is-drawn-box';

const shadesItsArt = (node: HudNode): boolean => (
  node.kind === 'element' && node.element.type !== 'spacer' && node.style !== undefined && !isDrawnBox(node.style)
);

export { shadesItsArt };
