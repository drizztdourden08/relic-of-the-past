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

const moveCss = (
  move: PassedMove | undefined, way: 'enter' | 'exit', own: Rect, { scale, scope }: { scale: number; scope: MotionScope },
): CSSProperties => {
  const spec = move?.[way];
  if (!move || !spec) return {};
  const { properties, duration, easing = 'ease-out', scaleFrom = HIDDEN_NODE_SCALE } = spec;
  const shift = move.slide?.[way];
  const scales = properties.includes('scale');
  const steps = [
    ...(shift ? [`translate(${shift.x * scale}px, ${shift.y * scale}px)`] : []),
    ...(scales ? [`scale(${resolveValue(scaleFrom, scope)})`] : []),
  ];
  const { fade, shape, fill } = MOVE_NAMES[way];
  const names = [...(properties.includes('opacity') ? [fade] : []), ...(steps.length > 0 ? [shape] : [])];
  const timing = `${Math.max(0, resolveValue(duration, scope))}ms ${easing}${fill}`;
  return {
    animation: names.map((name) => `${name} ${timing}`).join(', '),
    '--hud-move': steps.join(' '),
    ...(scales ? { transformOrigin: originIn(move.rect, own, scale) } : {}),
  } as CSSProperties;
};

export { moveCss };
