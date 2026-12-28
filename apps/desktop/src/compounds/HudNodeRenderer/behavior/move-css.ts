/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import { resolveValue } from '@rotp/hud';
import type { Rect } from '@rotp/hud';
import type { PassedMove } from './drawn-node.type';
import { HIDDEN_NODE_SCALE, MOVE_NAMES } from './hud-node-motion.constants';
import type { MotionScope } from './hud-node-motion.type';

const originIn = (whole: Rect, own: Rect, scale: number): string => (
  `${(whole.x + whole.w / 2 - own.x) * scale}px ${(whole.y + whole.h / 2 - own.y) * scale}px`
);

const shapeOf = (shift: { x: number; y: number } | undefined, scale: number, from: number | null): string => [
  ...(shift ? [`translate(${shift.x * scale}px, ${shift.y * scale}px)`] : []),
  ...(from === null ? [] : [`scale(${from})`]),
].join(' ');

const namesOf = (way: 'enter' | 'exit', fades: boolean, moves: boolean): string[] => {
  const { fade, shape } = MOVE_NAMES[way];
  return [...(fades ? [fade] : []), ...(moves ? [shape] : [])];
};

const moveCss = (
  move: PassedMove | undefined, way: 'enter' | 'exit', own: Rect, { scale, scope }: { scale: number; scope: MotionScope },
): CSSProperties => {
  const spec = move?.[way];
  if (!move || !spec) return {};
  const { properties, duration, easing = 'ease-out', scaleFrom = HIDDEN_NODE_SCALE } = spec;
  const scales = properties.includes('scale');
  const steps = shapeOf(move.slide?.[way], scale, scales ? resolveValue(scaleFrom, scope) : null);
  const timing = `${Math.max(0, resolveValue(duration, scope))}ms ${easing}${MOVE_NAMES[way].fill}`;
  return {
    animation: namesOf(way, properties.includes('opacity'), steps !== '').map((name) => `${name} ${timing}`).join(', '),
    '--hud-move': steps,
    ...(scales ? { transformOrigin: originIn(move.rect, own, scale) } : {}),
  } as CSSProperties;
};

export { moveCss };
