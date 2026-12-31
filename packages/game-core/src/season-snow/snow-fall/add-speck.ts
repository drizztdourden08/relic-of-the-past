/* @layer bridge-wasm @kind logic */
import type { Speck } from '../ash-field';
import { CLOUD } from '../ash-field/ash-field.constants';
import { valueAt } from '../snow-land/value-at';
import type { CloudCells, FallFrame } from './snow-fall.type';

const thicknessOf = ({ age, mass, radius, z }: Speck): number => {
  const plain = Math.min(CLOUD.thickest, CLOUD.least + Math.sqrt(mass) * CLOUD.perMass) * Math.min(1, age / CLOUD.fade);
  return ((plain * CLOUD.dense) / (radius * radius + CLOUD.core)) * (z < CLOUD.lowZ ? CLOUD.lowLeast + z * CLOUD.lowMore : 1);
};

const addSpeck = ({ thick, rows, shades }: CloudCells, { width, height, left, top }: FallFrame, speck: Speck): void => {
  const midX = speck.x - left, midY = speck.y - speck.z - top, { radius } = speck, thickness = thicknessOf(speck), low = Math.floor(speck.y - top);
  for (let y = Math.max(0, Math.floor(midY - radius)); y <= Math.min(height - 1, midY + radius); y += 1) {
    for (let x = Math.max(0, Math.floor(midX - radius)); x <= Math.min(width - 1, midX + radius); x += 1) {
      const near = 1 - Math.hypot(x + 0.5 - midX, y + 0.5 - midY) / radius, cell = y * width + x, value = thickness * Math.min(1, near * CLOUD.edge);
      if (near <= 0) continue;
      thick[cell] = valueAt(thick, cell) + value;
      rows[cell] = valueAt(rows, cell) + value * speck.y;
    }
  }
  if (low < 0 || low >= height) return;
  for (let across = -Math.floor(radius); across <= radius; across += 1) {
    const x = Math.floor(midX) + across;
    if (x >= 0 && x < width) shades[low * width + x] = valueAt(shades, low * width + x) + thickness * CLOUD.shadow;
  }
};

export { addSpeck };
