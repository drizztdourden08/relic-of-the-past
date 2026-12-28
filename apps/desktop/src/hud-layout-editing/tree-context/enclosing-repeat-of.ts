/* @layer renderer-components @kind logic */
import { embeddedOf } from '../node-edits/embedded-of';
import { PER_BUTTON } from './enclosing-repeat-of.constants';
import { rootsOf } from './roots-of';
import type { HudLayout, HudNode } from '@rotp/hud';
import type { RepeatSource } from './enclosing-repeat-of.type';

const enclosingRepeatOf = (doc: HudLayout, id: string): RepeatSource | null => {
  let found: RepeatSource | null = null;
  let hit = false;
  const visit = (node: HudNode, repeat: RepeatSource | null): void => {
    if (hit) return;
    if (node.id === id) { found = repeat; hit = true; return; }
    if (node.kind === 'container') { node.children.forEach((child) => visit(child, repeat)); return; }
    const { element } = node;
    if (element.type === 'repeat') visit(element.child, { count: element.count, list: element.list, item: element.item });
    else if (element.type === 'controls') embeddedOf(node).forEach((look) => visit(look, PER_BUTTON));
    else if (element.type === 'switch') {
      element.cases.forEach((c) => visit(c.node, repeat));
      if (element.otherwise) visit(element.otherwise, repeat);
    }
  };
  rootsOf(doc).forEach((root) => visit(root, null));
  return found;
};

export { enclosingRepeatOf };
