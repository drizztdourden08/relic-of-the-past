/* @layer renderer-hud @kind hook */
import { useLayoutEffect, useRef, useState } from 'react';
import { resolveValue } from '@rotp/hud';
import type { PlacedNode } from '@rotp/hud';
import type { NodeContext } from './drawn-node.type';
import type { Ghost, MotionScope } from './hud-node-motion.type';

const without = (gone: readonly Ghost[]) => (all: readonly Ghost[]): readonly Ghost[] => all.filter((ghost) => !gone.includes(ghost));

const useLeavingNodes = (
  nodes: readonly PlacedNode[], contextOf: (placed: PlacedNode) => NodeContext, scope: MotionScope, still: boolean,
): readonly Ghost[] => {
  const [ghosts, setGhosts] = useState<readonly Ghost[]>([]);
  const before = useRef<readonly Ghost[]>([]);
  const scopeNow = useRef(scope);

  useLayoutEffect(() => { scopeNow.current = scope; }, [scope]);

  useLayoutEffect(() => {
    const here = new Set(nodes.map(({ id }) => id));
    const gone = still ? [] : before.current.filter(({ placed, context: { move } }) => (
      !here.has(placed.id) && move?.exit && !here.has(move.owner)
    ));
    before.current = nodes.map((placed) => ({ placed, context: contextOf(placed) }));
    if (gone.length === 0) return;
    setGhosts((prev) => [...prev, ...gone]);
    const longest = Math.max(...gone.map(({ context }) => resolveValue(context.move?.exit?.duration ?? 0, scopeNow.current)));
    setTimeout(() => setGhosts(without(gone)), longest);
  }, [contextOf, nodes, still]);

  const here = new Set(nodes.map(({ id }) => id));
  return ghosts.filter(({ placed }, at) => (
    !here.has(placed.id) && ghosts.slice(at + 1).every((later) => later.placed.id !== placed.id)
  ));
};

export { useLeavingNodes };
