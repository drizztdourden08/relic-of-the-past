/* @layer shared-hud @kind logic */
import { hudControlScope } from '../../data/variables';
import { drawLook } from './draw-look';
import { NO_WAY } from './expand-controls.constants';
import type { HudContainer } from '../../types/hud-node';
import type { ButtonPlace, ControlsPass } from './expand-controls.type';

const drawButton = (pass: ControlsPass, place: ButtonPlace): HudContainer => {
  const { id, suffix, metrics: { box }, state: { scope }, count, keys, fillOf, spec } = pass;
  const { slot, size, left, top, way = NO_WAY } = place;
  const side = { px: box * size };
  return {
    kind: 'container',
    id: `${id}.at-${slot}${suffix}`,
    layout: 'grid',
    columns: [{ px: box }],
    rows: [{ px: box }],
    justifyItems: 'start',
    alignItems: 'start',
    size: { w: side, h: side },
    scale: size,
    margin: { left, top },
    place: { column: 1, row: 1 },
    children: drawLook(pass, spec.button, String(slot), {
      ...hudControlScope(scope, slot), ...way, size, index: slot - 1, count, keys, fill: fillOf(slot),
    }),
  };
};

export { drawButton };
