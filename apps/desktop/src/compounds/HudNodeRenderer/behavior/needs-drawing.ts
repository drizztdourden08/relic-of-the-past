/* @layer renderer-hud @kind logic */
import type { HudBoxStyle, HudElementSpec, HudNode } from '@rotp/hud';
import { NEW_PARTS } from './drawn-node.constants';

const isNewPart = (spec: HudElementSpec): boolean => {
  if (spec.type === 'glyph') return spec.press !== undefined;
  if (spec.type === 'text') return spec.wrap === true;
  return NEW_PARTS.has(spec.type);
};

const hasPlateArt = ({ frame, corner, picture, texture }: HudBoxStyle = {}): boolean => (
  [frame, corner, picture, texture].some((part) => part !== undefined)
);

const needsDrawing = (node: HudNode, inMenu: boolean): boolean => {
  if (inMenu || hasPlateArt(node.style)) return true;
  return node.kind === 'container' ? node.style !== undefined : isNewPart(node.element);
};

export { needsDrawing };
