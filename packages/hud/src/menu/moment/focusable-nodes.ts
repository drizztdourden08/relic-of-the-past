/* @layer shared-hud @kind logic */
import type { HudContainer, HudNode } from '../../types/hud-node';
import type { FocusPlace, Repeater } from './focusable-nodes.type';

const known = new WeakMap<HudContainer, ReadonlyMap<string, FocusPlace>>();

const collect = (node: HudNode, repeats: readonly Repeater[], found: Map<string, FocusPlace>): void => {
  if (node.focus) found.set(node.id, { node, repeats });
  if (node.kind === 'container') {
    node.children.forEach((child) => collect(child, repeats, found));
    return;
  }
  const { element } = node;
  if (element.type === 'repeat') collect(element.child, [element, ...repeats], found);
  if (element.type === 'controls') collect(element.button, [element, ...repeats], found);
  if (element.type !== 'switch') return;
  element.cases.forEach((one) => collect(one.node, repeats, found));
  if (element.otherwise) collect(element.otherwise, repeats, found);
};

const focusableNodes = (root: HudContainer): ReadonlyMap<string, FocusPlace> => {
  const ready = known.get(root);
  if (ready) return ready;
  const found = new Map<string, FocusPlace>();
  collect(root, [], found);
  known.set(root, found);
  return found;
};

export { focusableNodes };
