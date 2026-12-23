/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { HudNode, Value } from '@rotp/hud';
import type { SlotIndex } from '@rotp/game-data';
import type { StyleScope } from './hud-node-style.type';

const asked = (node: HudNode): Value | undefined => {
  if (node.kind !== 'element') return undefined;
  if (node.element.type === 'slot') return node.element.index;
  return node.element.type === 'glyph' ? node.element.slot : undefined;
};

const slotOf = (node: HudNode, scope: StyleScope): SlotIndex | null => {
  const slot = asked(node);
  return slot === undefined ? null : resolveValue(slot, scope);
};

export { slotOf };
