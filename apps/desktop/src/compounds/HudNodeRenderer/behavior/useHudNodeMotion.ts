/* @layer renderer-hud @kind hook */
import { moveCss } from './move-css';
import { ownMove } from './own-move';
import { resolveNodeAnimationStyle } from './resolve-node-animation';
import { useEnteringNodes } from './useEnteringNodes';
import { useLeavingNodes } from './useLeavingNodes';
import { useMotionClock } from './useMotionClock';
import { useNodeTransitionCss } from './useNodeTransitionCss';
import { useReducedMotion } from './useReducedMotion';
import type { CSSProperties } from 'react';
import type { PlacedNode } from '@rotp/hud';
import type { PassedMove } from './drawn-node.type';
import type { HudNodeMotionResult, MotionInput, NodeAnimationResult } from './hud-node-motion.type';

const useHudNodeMotion = (input: MotionInput): HudNodeMotionResult => {
  const { nodes, dataScope, displayScale, clockOverrideMs, contextOf } = input;
  const reducedMotion = useReducedMotion();
  const hasAnimation = nodes.some((p) => (p.node.animation?.length ?? 0) > 0);
  const nowMs = useMotionClock(hasAnimation && !reducedMotion, clockOverrideMs);
  const transitionCss = useNodeTransitionCss(input);
  const leaving = useLeavingNodes(nodes, contextOf, dataScope, reducedMotion);
  const ghostOf = new Map(leaving.map((ghost) => [ghost.placed, ghost]));

  const animated = ({ node: { animation, style } }: PlacedNode): NodeAnimationResult => resolveNodeAnimationStyle({
    animations: animation, nowMs, scope: dataScope, reducedMotion, style, displayScale,
  });

  const contextFor: HudNodeMotionResult['contextFor'] = (placed) => ghostOf.get(placed)?.context ?? contextOf(placed);

  const styleFor = (placed: PlacedNode): CSSProperties => {
    const transition = transitionCss.get(placed.id);
    return { ...animated(placed).css, ...(transition ? { transition } : {}) };
  };

  const moveOf = (placed: PlacedNode): PassedMove | undefined => ownMove(placed) ?? contextFor(placed).move;
  const isEntering = useEnteringNodes(nodes, moveOf);

  const moveFor = (placed: PlacedNode): CSSProperties => {
    const isLeaving = ghostOf.has(placed);
    if (reducedMotion || (!isLeaving && !isEntering(placed))) return {};
    return moveCss(moveOf(placed), isLeaving ? 'exit' : 'enter', placed.rect, { scale: displayScale, scope: dataScope });
  };

  return {
    renderNodes: [...nodes, ...leaving.map(({ placed }) => placed)],
    contextFor,
    styleFor,
    moveFor,
    opacityFor: (placed) => placed.opacity * animated(placed).opacityMultiplier,
  };
};

export { useHudNodeMotion };
