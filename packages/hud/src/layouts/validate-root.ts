/* @layer shared-hud @kind logic */
import { validateNode } from './validate-node';
import type { HudContainer } from '../types/hud-node';
import type { RootRules } from './validate-layout.type';

const validateRoot = (value: unknown, rules: RootRules): HudContainer | null => {
  const { path, locked, box, issues, seen, context = {}, menu } = rules;
  const node = validateNode(value, path, { issues, seen, context, ...(menu ? { menu } : {}) });
  if (!node) return null;
  if (node.kind !== 'container') {
    issues.push(`${path}: the ${box} is a container - it is the box everything in it sits inside`);
    return null;
  }
  for (const key of locked) {
    if (Reflect.get(node, key) !== undefined) {
      issues.push(`${path}.${key}: the ${box} is always exactly its view - ${key} is not a question it can answer`);
    }
  }
  return node;
};

export { validateRoot };
