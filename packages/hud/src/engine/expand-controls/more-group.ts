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
  const { id, suffix, metrics: { rowGap, perRow } } = pass;
  return linesOf(slots, perRow).map((line, at) => ({
    kind: 'container',
    id: `${id}.more-${at + 1}${suffix}`,
    direction: 'row',
    gap: { x: rowGap, y: 0 },
    children: line.map((slot) => drawButton(pass, { slot, size: PLAIN_SIZE, left: 0, top: 0 })),
  }));
};

export { moreGroup };
