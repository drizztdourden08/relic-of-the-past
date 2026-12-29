/* @layer shared-hud @kind logic */
import { drawButton } from './draw-button';
import { PLAIN_SIZE } from './expand-controls.constants';
import type { HudContainer } from '../../types/hud-node';
import type { ControlsPass, ControlTop } from './expand-controls.type';

const rowWidth = (count: number, box: number, gap: number): number => Math.max(0, count * (box + gap) - gap);

const topGroup = (pass: ControlsPass, { left, right }: ControlTop, atLeast: number): HudContainer[] => {
  if (left.length + right.length === 0) return [];
  const { id, suffix, metrics: { box, rowGap } } = pass;
  const width = Math.max(atLeast, rowWidth(left.length + right.length, box, rowGap));
  const places = [
    ...left.map((slot, at) => ({ slot, left: at * (box + rowGap) })),
    ...right.map((slot, at) => ({ slot, left: width - rowWidth(right.length - at, box, rowGap) })),
  ];
  return [{
    kind: 'container',
    id: `${id}.top${suffix}`,
    layout: 'grid',
    columns: [{ px: width }],
    rows: [{ px: box }],
    justifyItems: 'start',
    alignItems: 'start',
    size: { w: { px: width }, h: { px: box } },
    children: places.map((place) => drawButton(pass, { ...place, size: PLAIN_SIZE, top: 0 })),
  }];
};

export { topGroup };
