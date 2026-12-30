/* @layer bridge-wasm @kind logic */
import { FULL_TURN, isInArc, isOpenAt, touchField } from '../snow-field';
import type { Swing } from '../snow-field';
import { RING } from './snow-drifts.constants';
import type { Dent, DriftState } from './snow-drifts.type';
import { addPile, putSnow, takeSnow } from './snow-mass';

const WHOLE: Swing = { angle: 0, arc: FULL_TURN };

const ringWall = (state: DriftState, dent: Dent, swing: Swing = WHOLE): void => {
  const { x: midX, y: midY, halfWidth, halfDepth, share, throws } = dent, isWhole = swing.arc >= FULL_TURN;
  for (let y = Math.floor(midY - halfDepth); y <= midY + halfDepth; y += 1) {
    for (let x = Math.floor(midX - halfWidth); x <= midX + halfWidth; x += 1) {
      const across = (x + 0.5 - midX) / halfWidth, down = (y + 0.5 - midY) / halfDepth, far = Math.hypot(across, down) || 0.01;
      if (!isOpenAt(state.land, x, y) || far > 1 || !isInArc(across, down, swing) || (!isWhole && far < RING.hollow)) continue;
      const cell = y * state.land.width + x, mass = takeSnow(state, cell, share * Math.min(1, (1 - far) * RING.edge + RING.least)), out = RING.start + state.dice() * state.dice() * throws;
      if (!putSnow(state, { x: midX + (across / far) * halfWidth * out, y: midY + (down / far) * halfDepth * out, mass }, { x: midX, y: midY })) addPile(state, cell, mass);
    }
  }
  const wide = halfWidth * (1 + throws), high = halfDepth * (1 + throws);
  touchField(state.field, Math.floor(midX - wide) - RING.touch, Math.floor(midY - high) - RING.touch, Math.ceil(midX + wide) + RING.touch + 1, Math.ceil(midY + high) + RING.touch + 1);
};

export { ringWall };
