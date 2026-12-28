/* @layer shared-hud @kind logic */
import { drawButton } from './draw-button';
import { drawLook } from './draw-look';
import { PLAIN_SIZE, SAME_LINE } from './expand-controls.constants';
import type { HudControlSpot } from '../../types/hud-controls';
import type { HudContainer, HudNode } from '../../types/hud-node';
import type { ControlCross, ControlMetrics, ControlsPass } from './expand-controls.type';

const cornerOf = ({ x, y, size = PLAIN_SIZE }: HudControlSpot, { box, step }: ControlMetrics) => {
  const side = box * size;
  return { left: x * step - side / 2, top: y * step - side / 2, side };
};

const wayOf = (at: number, middle: number): number => (Math.abs(at - middle) < SAME_LINE ? 0 : Math.sign(at - middle));

const middleOf = (values: readonly number[]): number => (Math.min(...values) + Math.max(...values)) / 2;

const groundOf = (pass: ControlsPass, name: 'face' | 'dpad', size: HudContainer['size']): HudNode[] => {
  const { id, suffix, spec } = pass;
  const look = name === 'face' ? spec.faceGround : spec.dpadGround;
  if (!look) return [];
  return [{
    kind: 'container', id: `${id}.${name}-ground${suffix}`, layout: 'grid', columns: ['fill'], rows: ['fill'], size,
    place: { column: 1, row: 1 }, children: drawLook(pass, look, name, {}),
  }];
};

const crossGroup = (pass: ControlsPass, name: 'face' | 'dpad', { frame, held }: ControlCross): HudContainer[] => {
  if (held.length === 0) return [];
  const { id, suffix, metrics } = pass;
  const corners = frame.map((spot) => cornerOf(spot, metrics));
  const left = Math.min(...corners.map((corner) => corner.left));
  const top = Math.min(...corners.map((corner) => corner.top));
  const w = { px: Math.max(...corners.map((corner) => corner.left + corner.side)) - left };
  const h = { px: Math.max(...corners.map((corner) => corner.top + corner.side)) - top };
  const middle = { x: middleOf(frame.map(({ x }) => x)), y: middleOf(frame.map(({ y }) => y)) };
  const buttons = held.map((spot) => {
    const corner = cornerOf(spot, metrics);
    return drawButton(pass, {
      slot: spot.slot, size: spot.size ?? PLAIN_SIZE, left: corner.left - left, top: corner.top - top,
      way: { x: wayOf(spot.x, middle.x), y: wayOf(spot.y, middle.y), dpad: name === 'dpad' ? 1 : 0 },
    });
  });
  return [{
    kind: 'container',
    id: `${id}.${name}${suffix}`,
    layout: 'grid',
    columns: [w],
    rows: [h],
    justifyItems: 'start',
    alignItems: 'start',
    size: { w, h },
    children: [...groundOf(pass, name, { w, h }), ...buttons],
  }];
};

export { crossGroup };
