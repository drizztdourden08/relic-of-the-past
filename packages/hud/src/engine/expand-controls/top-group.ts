/* @layer shared-hud @kind logic */
import { drawButton } from './draw-button';
import { PLAIN_SIZE } from './expand-controls.constants';
import type { HudContainer } from '../../types/hud-node';
import type { ControlsPass, ControlTop } from './expand-controls.type';

const rowWidth = (count: number, box: number, gap: number): number => Math.max(0, count * (box + gap) - gap);

const topGroup = (pass: ControlsPass, { left, right }: ControlTop, atLeast: number): HudContainer[] => {
  if (left.length + right.length === 0) return [];
  const { id, suffix, metrics: { box, rowGap }, dropOf } = pass;
  const width = Math.max(atLeast, rowWidth(left.length + right.length, box, rowGap));
  const places = [
    ...left.map((slot, at) => ({ slot, left: at * (box + rowGap) })),
    ...right.map((slot, at) => ({ slot, left: width - rowWidth(right.length - at, box, rowGap) })),
  ];
  const height = box * (1 + Math.max(0, ...[...left, ...right].map(dropOf)));
  return [{
    kind: 'container',
    id: `${id}.top${suffix}`,
    layout: 'grid',
    columns: [{ px: width }],
    rows: [{ px: height }],
    justifyItems: 'start',
    alignItems: 'start',
    size: { w: { px: width }, h: { px: height } },
    children: places.map((place) => drawButton(pass, { ...place, size: PLAIN_SIZE, top: dropOf(place.slot) * box })),
  }];
};

export { topGroup };
