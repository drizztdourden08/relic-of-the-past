/* @layer renderer-hud @kind constants */
import type { HudElementSpec, HudTransitionProperty } from '@rotp/hud';
import type { NodeContext } from './drawn-node.type';

const NEW_PARTS: ReadonlySet<HudElementSpec['type']> = new Set(['page', 'link', 'bar', 'hero', 'snapshot', 'controller', 'map', 'map-sign', 'clock']);

const NO_CONTEXT: NodeContext = { clip: null };

const DRAWN_CSS_PROPERTIES: Record<HudTransitionProperty, readonly string[]> = {
  size: ['width', 'height'],
  position: ['left', 'top'],
  opacity: ['opacity'],
  scale: ['transform', 'left', 'top', 'width', 'height'],
  tint: ['filter'],
  color: ['filter', 'color', 'background-color', 'border-color', 'box-shadow'],
};

export { DRAWN_CSS_PROPERTIES, NEW_PARTS, NO_CONTEXT };
