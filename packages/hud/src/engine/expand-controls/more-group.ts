/* @layer shared-hud @kind logic */
import { drawButton } from './draw-button';
import { PLAIN_SIZE } from './expand-controls.constants';
import type { HudContainer } from '../../types/hud-node';
import type { ControlsPass } from './expand-controls.type';

const linesOf = (slots: readonly number[], perRow: number): number[][] => {
  const length = perRow >= 1 ? Math.floor(perRow) : slots.length;
  return Array.from({ length: Math.ceil(slots.length / length) }, (_, at) => slots.slice(at * length, (at + 1) * length));
};

const moreGroup = (pass: ControlsPass, slots: readonly number[]): HudContainer[] => {
  if (slots.length === 0) return [];
  const { id, suffix, spec, metrics: { box, gap, rowGap, perRow } } = pass;
  const { arrange, align = 'end' } = spec;
  const isPad = arrange === 'pad';
  const lines = linesOf(slots, perRow);
  const reach = (count: number): { px: number } => ({ px: count * (box + rowGap) - rowGap });
  return [{
    kind: 'container',
    id: `${id}.more${suffix}`,
    direction: 'column',
    align: isPad ? 'center' : align,
    gap: { x: 0, y: rowGap },
    ...(isPad && gap > rowGap && spec.roomy ? { margin: { top: gap - rowGap } } : {}),
    size: { w: reach(Math.max(...lines.map((line) => line.length))), h: reach(lines.length) },
    children: lines.map((line, at) => ({
      kind: 'container',
      id: `${id}.more-${at + 1}${suffix}`,
      direction: 'row',
      gap: { x: rowGap, y: 0 },
      children: line.map((slot) => drawButton(pass, { slot, size: PLAIN_SIZE, left: 0, top: 0 })),
    })),
  }];
};

export { moreGroup };
