/* @layer renderer-hud @kind hook */
import { useEffect, useRef, useState } from 'react';
import type { PlacedNode } from '@rotp/hud';
import { addGhosts } from './add-ghosts';
import { enterExitCss } from './enter-exit-css';
import { hasTransition } from './has-transition';
import { hiddenNodeStyle } from './hidden-node-style';
import type { EnterExitResult, Ghost } from './hud-node-motion.type';
import { scheduleGhostRemoval } from './schedule-ghost-removal';
import { withoutIds } from './without-ids';

const useEnterExit = (nodes: readonly PlacedNode[]): EnterExitResult => {
  const seenRef = useRef<Set<string>>(new Set());
  const [enteringIds, setEnteringIds] = useState<ReadonlySet<string>>(new Set());
  const [ghosts, setGhosts] = useState<readonly Ghost[]>([]);
  const prevByIdRef = useRef<ReadonlyMap<string, PlacedNode>>(new Map());

  const currentIds = new Set(nodes.map((p) => p.id));
  const arrivals = nodes.filter((p) => !seenRef.current.has(p.id) && hasTransition(p, 'enter'));
  const departures = [...prevByIdRef.current.values()].filter((p) => !currentIds.has(p.id) && hasTransition(p, 'exit'));

  useEffect(() => {
    nodes.forEach((p) => seenRef.current.add(p.id));
    prevByIdRef.current = new Map(nodes.map((p) => [p.id, p] as const));

    if (arrivals.length) {
      const arrivalIds = arrivals.map((p) => p.id);
      setEnteringIds((prev) => new Set([...prev, ...arrivalIds]));
      requestAnimationFrame(() => setEnteringIds((prev) => withoutIds(prev, arrivalIds)));
    }
  }, [nodes]);

  useEffect(() => {
    if (!departures.length) return;
    setGhosts((prev) => addGhosts(prev, departures, performance.now()));
    departures.forEach((placed) => scheduleGhostRemoval(placed, setGhosts));
  }, [nodes]);

  const ghostNodes = ghosts.map((g) => g.placed);
  const placedOf = (id: string) => nodes.find((p) => p.id === id) ?? ghostNodes.find((p) => p.id === id);
  const exitingIds = new Set(ghosts.map((g) => g.placed.id).filter((id) => !currentIds.has(id)));

  return {
    renderNodes: [...nodes, ...ghostNodes.filter((g) => !currentIds.has(g.id))],
    enterStyle: (id) => (enteringIds.has(id) ? hiddenNodeStyle(placedOf(id), true) : {}),
    exitStyle: (id) => (exitingIds.has(id) ? hiddenNodeStyle(placedOf(id), false) : {}),
    transitionCss: (id) => enterExitCss({ id, nodes, ghosts, enteringIds, exitingIds }),
  };
};

export { useEnterExit };
