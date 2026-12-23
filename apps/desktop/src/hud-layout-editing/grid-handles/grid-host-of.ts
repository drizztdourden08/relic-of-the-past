/* @layer renderer-components @kind logic */
import type { PlacedNode } from '@rotp/hud';

const isGrid = (entry: PlacedNode): boolean => entry.node.kind === 'container' && entry.node.layout === 'grid';

const gridHostOf = (placed: readonly PlacedNode[], selectedId: string | null): { host: PlacedNode; child: PlacedNode | null } | null => {
  const own = placed.find((entry) => entry.id === selectedId);
  if (!own) return null;
  const parent = placed.find((entry) =>
    isGrid(entry) && entry.node.kind === 'container' && entry.node.children.some((child) => child.id === own.id));
  if (parent) return { host: parent, child: own };
  return isGrid(own) ? { host: own, child: null } : null;
};

export { gridHostOf };
