/* @layer shared-hud @kind logic */
import type { PlacedNode } from '../../engine/engine.type';
import type { HudMenuFocusable } from '../menu-view.type';

const OFF = '0';

const focusablesOf = (placed: readonly PlacedNode[]): HudMenuFocusable[] => placed.flatMap(({ id, node, rect }) => (
  node.focus && node.focus.when !== OFF
    ? [{ id, rect, start: node.focus.start !== undefined && node.focus.start !== OFF }]
    : []
));

export { focusablesOf };
