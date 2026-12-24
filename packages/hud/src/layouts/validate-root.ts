/* @layer shared-hud @kind logic */
import { ISSUE } from './issue-texts';
import { validateNode } from './validate-node';
import type { HudContainer } from '../types/hud-node';
import type { RootRules } from './validate-layout.type';

const validateRoot = (value: unknown, rules: RootRules): HudContainer | null => {
  const { path, locked, box, issues, seen, context = {}, menu } = rules;
  const node = validateNode(value, path, { issues, seen, context, ...(menu ? { menu } : {}) });
  if (!node) return null;
  if (node.kind !== 'container') {
    issues.push({ path, message: ISSUE.rootContainer(box) });
    return null;
  }
  for (const key of locked) {
    if (Reflect.get(node, key) !== undefined) {
      issues.push({ path: `${path}.${key}`, message: ISSUE.rootFixed(box, key) });
    }
  }
  return node;
};

export { validateRoot };
