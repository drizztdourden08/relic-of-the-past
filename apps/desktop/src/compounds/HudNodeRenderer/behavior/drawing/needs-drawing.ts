/* @layer renderer-hud @kind logic */
import type { HudElementSpec, HudNode } from '@rotp/hud';
import { NEW_PARTS } from './drawing.constants';

const hasNewSpec = (spec: HudElementSpec): boolean => {
  if (NEW_PARTS.has(spec.type)) return true;
  if (spec.type === 'glyph') return spec.press !== undefined;
  if (spec.type === 'sprite') return typeof spec.file !== 'string';
  if (spec.type !== 'text') return false;
  return Boolean(spec.wrap) || (typeof spec.value === 'object' && !('expr' in spec.value));
};

const needsDrawing = (node: HudNode): boolean => {
  if (node.states?.length || node.focus || node.style?.frame) return true;
  return node.kind === 'container' ? node.scroll !== undefined : hasNewSpec(node.element);
};

export { needsDrawing };
