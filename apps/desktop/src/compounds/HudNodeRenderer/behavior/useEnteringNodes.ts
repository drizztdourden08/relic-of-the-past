/* @layer renderer-hud @kind hook */
import { useEffect, useRef } from 'react';
import type { PlacedNode } from '@rotp/hud';
import type { PassedMove } from './drawn-node.type';

const useEnteringNodes = (
  nodes: readonly PlacedNode[], moveOf: (placed: PlacedNode) => PassedMove | undefined,
): (placed: PlacedNode) => boolean => {
  const before = useRef<ReadonlyMap<string, boolean>>(new Map());

  const cameWithOwner = (placed: PlacedNode): boolean => {
    const owner = moveOf(placed)?.owner;
    return owner === undefined || owner === placed.id || !before.current.has(owner);
  };
  const now = new Map(nodes.map((placed) => [placed.id, before.current.get(placed.id) ?? cameWithOwner(placed)]));

  useEffect(() => { before.current = now; });

  return ({ id }) => now.get(id) ?? false;
};

export { useEnteringNodes };
