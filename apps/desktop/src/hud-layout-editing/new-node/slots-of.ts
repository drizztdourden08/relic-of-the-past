/* @layer renderer-components @kind logic */
import type { HudNode, Value } from '@rotp/hud';

const fixedSlot = (slot: Value | undefined): number[] => (typeof slot === 'number' ? [slot] : []);

const slotsOf = (node: HudNode): number[] => {
  if (node.kind !== 'element') return [];
  const spec = node.element;
  if (spec.type === 'slot') return fixedSlot(spec.index);
  if (spec.type === 'glyph') return fixedSlot(spec.slot);
  if (spec.type === 'button' && spec.bind.kind === 'slot') return [spec.bind.index];
  return [];
};

export { slotsOf };
