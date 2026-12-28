/* @layer renderer-components @kind logic */
import { mapControlNodes } from '@rotp/hud';
import type { HudElement, HudNode, HudRepeatSpec, Value } from '@rotp/hud';
import { embeddedOf } from '../node-edits';
import { ALWAYS } from './hidden-part.constants';

const atLeastOne = (count: Value = 1): Value => (
  typeof count === 'number' ? Math.max(count, 1) : { ...count, expr: `max(${count.expr}, 1)` }
);

const openRepeat = (spec: HudRepeatSpec, child: HudNode, dropsLists: boolean): HudRepeatSpec => {
  const { list, count, ...rest } = spec;
  return list && !dropsLists ? { ...spec, child } : { ...rest, child, count: atLeastOne(count) };
};

const openElement = (node: HudElement, id: string, dropsLists: boolean): HudNode | null => {
  const { element } = node;
  const inside = embeddedOf(node).map((inner) => openTo(inner, id, dropsLists));
  const opened = inside.find((inner) => inner !== null);
  if (!opened) return null;
  if (element.type === 'controls') {
    const looks = embeddedOf(node);
    return { ...node, element: { ...mapControlNodes(element, (look) => inside[looks.indexOf(look)] ?? look), hide: 'none' } };
  }
  if (element.type === 'repeat') return { ...node, element: openRepeat(element, opened, dropsLists) };
  return { ...node, element: { type: 'switch', cases: [{ when: ALWAYS, node: opened }] } };
};

const openTo = (node: HudNode, id: string, dropsLists: boolean): HudNode | null => {
  if (node.id === id) return node;
  if (node.kind === 'element') return openElement(node, id, dropsLists);
  const opened = node.children.map((child) => openTo(child, id, dropsLists));
  if (opened.every((child) => child === null)) return null;
  return { ...node, children: node.children.map((child, at) => opened[at] ?? child) };
};

export { openTo };
