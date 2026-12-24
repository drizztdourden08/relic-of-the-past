/* @layer renderer-components @kind logic */
import { CONTAINER_PREFIXES, GENERATED_ID } from './has-generated-id.constants';
import type { HudNode } from '@rotp/hud';

const hasGeneratedId = (node: HudNode): boolean => {
  const prefix = GENERATED_ID.exec(node.id)?.[1];
  if (prefix === undefined) return false;
  return node.kind === 'container' ? CONTAINER_PREFIXES.has(prefix) : node.element.type === prefix;
};

export { hasGeneratedId };
