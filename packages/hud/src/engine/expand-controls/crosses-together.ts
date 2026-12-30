/* @layer shared-hud @kind logic */
import { pxOf } from '../measure/px-of';
import { PLAIN_SIZE } from './expand-controls.constants';
import type { Size } from '../../layouts/geometry.type';
import type { HudControlSpot } from '../../types/hud-controls';
import type { HudContainer } from '../../types/hud-node';
import type { ControlsPass } from './expand-controls.type';

const sizeOf = ({ size }: HudContainer, { state: { scope } }: ControlsPass): Size => ({
  w: pxOf(size?.w, { scope }) ?? 0, h: pxOf(size?.h, { scope }) ?? 0,
});

const oneAboveTheOther = (pass: ControlsPass, face: HudContainer, dpad: HudContainer): HudContainer => {
  const { id, suffix, spec: { align = 'end' }, metrics: { gap } } = pass;
  const above = sizeOf(face, pass);
  const below = sizeOf(dpad, pass);
  const inwards = (above.w - below.w) / 2;
  const margin = { start: { left: inwards }, center: {}, end: { right: inwards } }[align];
  return {
    kind: 'container', id: `${id}.crosses${suffix}`, direction: 'column', align, gap: { x: 0, y: gap },
    size: { w: { px: Math.max(above.w, below.w) }, h: { px: above.h + gap + below.h } },
    children: [face, { ...dpad, margin }],
  };
};

const leftEdgeOf = ({ metrics: { box, step } }: ControlsPass, frame: readonly HudControlSpot[]): number => (
  Math.min(...frame.map(({ x, size = PLAIN_SIZE }) => x * step - (box * size) / 2))
);

const underButton = (
  pass: ControlsPass, [face, dpad]: readonly [HudContainer, HudContainer], button: HudControlSpot, frame: readonly HudControlSpot[],
): HudContainer => {
  const { id, suffix, reach, metrics: { step, gap } } = pass;
  const above = sizeOf(face, pass);
  const below = sizeOf(dpad, pass);
  const leftUnder = (x: number): number => x * step - leftEdgeOf(pass, frame) - below.w / 2;
  const left = leftUnder(button.x);
  const top = above.h + gap;
  const from = Math.min(0, left, leftUnder(reach));
  const w = { px: Math.max(above.w, left + below.w) - from };
  const h = { px: top + below.h };
  const place = { column: 1, row: 1 };
  return {
    kind: 'container', id: `${id}.crosses${suffix}`, layout: 'grid', columns: [w], rows: [h], justifyItems: 'start', alignItems: 'start',
    size: { w, h },
    children: [{ ...face, place, margin: { left: -from } }, { ...dpad, place, margin: { left: left - from, top } }],
  };
};

const crossesTogether = (pass: ControlsPass, crosses: HudContainer[], frame: readonly HudControlSpot[]): HudContainer[] => {
  const [face, dpad] = crosses;
  if (!face || !dpad) return crosses;
  const button = frame.find(({ at }) => at === pass.dpadUnder);
  return [button ? underButton(pass, [face, dpad], button, frame) : oneAboveTheOther(pass, face, dpad)];
};

export { crossesTogether };
