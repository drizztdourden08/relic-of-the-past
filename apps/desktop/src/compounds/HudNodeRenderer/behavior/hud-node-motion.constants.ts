/* @layer renderer-hud @kind constants */
import type { HudTransitionProperty } from '@rotp/hud';

const CSS_PROPERTIES: Record<HudTransitionProperty, readonly string[]> = {
  size: ['width', 'height'],
  position: ['left', 'top'],
  opacity: ['opacity'],
  scale: ['transform'],
  tint: ['filter'],
  color: ['filter'],
};

const HIDDEN_NODE_SCALE = 0.85;

const MOVE_NAMES = {
  enter: { fade: 'hud-enter-fade', shape: 'hud-enter-move', fill: '' },
  exit: { fade: 'hud-leave-fade', shape: 'hud-leave-move', fill: ' forwards' },
} as const;

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export { CSS_PROPERTIES, HIDDEN_NODE_SCALE, MOVE_NAMES, REDUCED_MOTION_QUERY };
