/* @layer renderer-components @kind logic */
import type { HudNode } from '@rotp/hud';
import { nestedIn } from './nested-in';

const holdsPage = (node: HudNode, level: number): boolean =>
  node.kind === 'element' && node.element.type === 'page' && (node.element.level ?? 0) <= level;

const pathToPage = (node: HudNode, level: number): readonly HudNode[] => {
  if (holdsPage(node, level)) return [node];
  const deeper = nestedIn(node).map((child) => pathToPage(child, level)).find((path) => path.length > 0);
  return deeper ? [node, ...deeper] : [];
};

export { pathToPage };
