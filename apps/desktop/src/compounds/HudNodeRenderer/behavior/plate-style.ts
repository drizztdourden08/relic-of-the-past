/* @layer renderer-hud @kind logic */
import type { HudBoxStyle, HudNode } from '@rotp/hud';
import { shadesItsArt } from './shades-its-art';

const plateStyle = (node: HudNode): HudBoxStyle | undefined => (
  node.style?.shadow && shadesItsArt(node) ? { ...node.style, shadow: undefined } : node.style
);

export { plateStyle };
