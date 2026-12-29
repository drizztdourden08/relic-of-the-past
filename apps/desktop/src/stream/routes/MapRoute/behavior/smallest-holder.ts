/* @layer renderer-app @kind logic */
import type { HudContainer, HudElementSpec, HudNode } from '@rotp/hud';

type Test = (spec: HudElementSpec) => boolean;

const inside = (node: HudNode): readonly HudNode[] => {
  if (node.kind === 'container') return node.children;
  const { element } = node;
  if (element.type === 'repeat') return [element.child];
  return element.type === 'switch' ? [...element.cases.map((one) => one.node), ...(element.otherwise ? [element.otherwise] : [])] : [];
};

const holds = (node: HudNode, test: Test): boolean => (
  (node.kind === 'element' && test(node.element)) || inside(node).some((one) => holds(one, test))
);

const smallestHolder = (node: HudNode, tests: readonly Test[]): HudContainer | null => {
  if (!tests.every((test) => holds(node, test))) return null;
  const below = inside(node).map((one) => smallestHolder(one, tests)).find((one) => one !== null);
  return below ?? (node.kind === 'container' ? node : null);
};

export { smallestHolder };
