/* @layer bridge-wasm @kind logic */
import { FULL_TURN, isInArc, isOpenAt, touchField } from '../snow-field';
import type { Swing } from '../snow-field';
import { addPile } from './add-pile';
import { putSnow } from './put-snow';
import { RING, WHOLE } from './snow-drifts.constants';
import type { Dent, DriftState } from './snow-drifts.type';
import { takeSnow } from './take-snow';

const throwOut = (state: DriftState, { x: midX, y: midY, halfWidth, halfDepth, share, throws }: Dent, { x, y }: { x: number; y: number }, swing: Swing): void => {
  const across = (x + 0.5 - midX) / halfWidth, down = (y + 0.5 - midY) / halfDepth, far = Math.hypot(across, down) || 0.01, nearest = swing.arc >= FULL_TURN ? 0 : RING.hollow;
  if (!isOpenAt(state.land, x, y) || far > 1 || far < nearest || !isInArc(across, down, swing)) return;
  const cell = y * state.land.width + x, mass = takeSnow(state, cell, share * Math.min(1, (1 - far) * RING.edge + RING.least)), out = RING.start + state.dice() * state.dice() * throws;
  if (!putSnow(state, { x: midX + (across / far) * halfWidth * out, y: midY + (down / far) * halfDepth * out, mass }, { x: midX, y: midY })) addPile(state, cell, mass);
};

const ringWall = (state: DriftState, dent: Dent, swing: Swing = WHOLE): void => {
  const { x: midX, y: midY, halfWidth, halfDepth, throws } = dent, wide = halfWidth * (1 + throws), high = halfDepth * (1 + throws);
  for (let y = Math.floor(midY - halfDepth); y <= midY + halfDepth; y += 1) for (let x = Math.floor(midX - halfWidth); x <= midX + halfWidth; x += 1) throwOut(state, dent, { x, y }, swing);
  touchField(state.field, {
    left: Math.floor(midX - wide) - RING.touch, top: Math.floor(midY - high) - RING.touch, right: Math.ceil(midX + wide) + RING.touch + 1, bottom: Math.ceil(midY + high) + RING.touch + 1,
  });
};

export { ringWall };
