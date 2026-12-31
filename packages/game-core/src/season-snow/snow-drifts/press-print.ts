/* @layer bridge-wasm @kind logic */
import { FIELD_CHANNELS, FULL_TURN, isOpenAt, touchField } from '../snow-field';
import { PRINT } from './snow-drifts.constants';
import type { DriftState, Print } from './snow-drifts.type';
import { addPile } from './add-pile';
import { massAt } from './mass-at';
import { packedAt } from './packed-at';
import { putSnow } from './put-snow';
import { takeSnow } from './take-snow';

const pressPrint = (state: DriftState, { x: midX, y: midY, halfWidth, halfDepth, press }: Print): void => {
  const { land, field, dice } = state;
  for (let y = Math.floor(midY - halfDepth); y <= midY + halfDepth; y += 1) {
    for (let x = Math.floor(midX - halfWidth); x <= midX + halfWidth; x += 1) {
      const far = Math.hypot((x + 0.5 - midX) / halfWidth, (y + 0.5 - midY) / halfDepth), cell = y * land.width + x;
      if (!isOpenAt(land, x, y) || far > 1 || massAt(state, cell) < PRINT.leastSnow) continue;
      const share = Math.min(1, press * Math.min(1, (1 - far) / PRINT.soft + PRINT.least)), mass = takeSnow(state, cell, PRINT.moved * share), turn = dice() * FULL_TURN;
      if (!putSnow(state, { x: midX + Math.cos(turn) * halfWidth * PRINT.beside, y: midY + Math.sin(turn) * halfDepth * PRINT.beside, mass }, { x: midX, y: midY })) addPile(state, cell, mass);
      const packed = packedAt(state, cell);
      field.data[cell * FIELD_CHANNELS] = Math.max(packed, Math.min(PRINT.most, packed + (1 - packed) * share));
    }
  }
  touchField(field, {
    left: Math.floor(midX - halfWidth) - PRINT.touch, top: Math.floor(midY - halfDepth) - PRINT.touch, right: Math.ceil(midX + halfWidth) + PRINT.touch + 1, bottom: Math.ceil(midY + halfDepth) + PRINT.touch + 1,
  });
};

export { pressPrint };
