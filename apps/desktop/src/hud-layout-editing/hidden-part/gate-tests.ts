/* @layer renderer-components @kind logic */
import type { HudElement, HudNode, HudRepeatSpec, HudSwitchSpec } from '@rotp/hud';
import { embeddedOf } from '../node-edits';
import { LIST_HAS_ENTRIES } from './hidden-part.constants';
import type { GateTest } from './hidden-part.type';

const repeatTest = ({ list, count = 1 }: HudRepeatSpec): GateTest => {
  if (list) return { expr: LIST_HAS_ENTRIES, wants: true };
  return { expr: `(${typeof count === 'number' ? count : count.expr}) >= 1`, wants: true };
};

const switchTests = ({ cases }: HudSwitchSpec, at: number): GateTest[] => [
  ...cases.slice(0, at).map(({ when }) => ({ expr: when, wants: false })),
  ...cases.slice(at, at + 1).map(({ when }) => ({ expr: when, wants: true })),
];

const ownTests = ({ element }: HudElement, at: number): GateTest[] => {
  if (element.type === 'repeat') return [repeatTest(element)];
  return element.type === 'switch' ? switchTests(element, at) : [];
};

const gateTests = (node: HudNode, id: string): readonly GateTest[] | null => {
  if (node.id === id) return [];
  const below = (node.kind === 'container' ? node.children : embeddedOf(node)).map((inner) => gateTests(inner, id));
  const at = below.findIndex((tests) => tests !== null);
  const deeper = below[at];
  if (!deeper) return null;
  return node.kind === 'container' ? deeper : [...ownTests(node, at), ...deeper];
};

export { gateTests };
