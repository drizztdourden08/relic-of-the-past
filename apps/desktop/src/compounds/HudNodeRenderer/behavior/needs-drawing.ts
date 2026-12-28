/* @layer renderer-hud @kind logic */
import type { HudElementSpec, HudNode } from '@rotp/hud';
import { NEW_PARTS } from './drawn-node.constants';

const isNewPart = (spec: HudElementSpec): boolean => {
  if (spec.type === 'glyph') return spec.press !== undefined;
  if (spec.type === 'text') return spec.wrap === true;
  return NEW_PARTS.has(spec.type);
};

const needsDrawing = (node: HudNode, inMenu: boolean): boolean => {
  if (inMenu || node.style?.frame || node.style?.corner) return true;
  return node.kind === 'container' ? node.style !== undefined : isNewPart(node.element);
};

export { needsDrawing };
