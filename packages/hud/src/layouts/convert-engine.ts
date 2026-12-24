/* @layer shared-hud @kind logic */
import { FLEX_ONLY, GRID_ONLY, RING_ONLY } from './convert-engine.constants';
import type { HudContainer, HudNode } from '../types/hud-node';
import type { EnginePatch, HudEngine } from './convert-engine.type';

const dropped = (keys: readonly string[]): EnginePatch =>
  Object.fromEntries(keys.map((key) => [key, undefined]));

const furthestColumn = (children: readonly HudNode[]): number =>
  children.reduce((max, child) => {
    const place = child.place;
    if (!place?.column) return max;
    return Math.max(max, place.column + (place.colSpan ?? 1) - 1);
  }, 1);

const leaving = (node: HudContainer): EnginePatch => {
  if (node.layout === 'grid') return dropped(GRID_ONLY);
  return dropped(node.layout === 'ring' ? RING_ONLY : FLEX_ONLY);
};

const toFlexPatch = (node: HudContainer): EnginePatch => {
  const direction = node.layout === 'grid' && node.columns.length <= 1 ? 'column' : 'row';
  return { ...leaving(node), layout: 'flex', direction };
};

const toGridPatch = (node: HudContainer): EnginePatch => {
  const isRow = 'direction' in node && node.direction === 'row';
  const count = Math.max(1, isRow ? node.children.length : 1, furthestColumn(node.children));
  return {
    ...leaving(node),
    layout: 'grid',
    columns: Array.from({ length: count }, () => 'auto'),
  };
};

const engineSwitchPatch = (node: HudContainer, engine: HudEngine): EnginePatch | null => {
  const current = node.layout ?? 'flex';
  if (current === engine) return null;
  if (engine === 'ring') return { ...leaving(node), layout: 'ring' };
  return engine === 'grid' ? toGridPatch(node) : toFlexPatch(node);
};

export { engineSwitchPatch };
