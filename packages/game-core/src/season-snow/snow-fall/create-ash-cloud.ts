/* @layer bridge-wasm @kind logic */
import { CLOUD, CLOUD_COLOR } from '../ash-field/ash-field.constants';
import { cellHash } from '../ash-field/cell-hash';
import type { Speck } from '../ash-field';
import { HOLD } from '../snow-land';
import { valueAt } from '../snow-land/value-at';
import { drawGlow } from './draw-glow';
import { LAYER, SPECK_GLOW } from './snow-fall.constants';
import type { FallFrame, Shade } from './snow-fall.type';

const PIXEL_BYTES = 4;
const MASK_CHANNELS = 2;

interface CloudCells {
  thick: Float32Array;
  rows: Float32Array;
  shades: Float32Array;
}

const newCells = (count: number): CloudCells => ({ thick: new Float32Array(count), rows: new Float32Array(count), shades: new Float32Array(count) });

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

const isHidden = ({ scene: { mask, feet, land }, left, top, width }: FallFrame, cell: number, layer: number, ground: number): boolean => {
  if (layer === LAYER.body) return (feet[valueAt(mask.data, cell * MASK_CHANNELS + 1) - 1] ?? 0) - top > ground - top + CLOUD.over;
  const x = (cell % width) + left, y = Math.floor(cell / width) + top;
  if (x < 0 || y < 0 || x >= land.width || y >= land.height) return false;
  const rise = valueAt(land.hold, (y * land.width + x) * HOLD.channels + HOLD.order);
  return rise > CLOUD.rise && y + rise > ground + CLOUD.front;
};

const levelOf = (thickness: number): number => CLOUD.steps.filter((from) => thickness >= from).length;

const paintCell = (frame: FallFrame, { thick, rows, shades }: CloudCells, cell: number, color: Shade): readonly number[] | null => {
  const { scene: { mask }, left, top, width } = frame, layer = valueAt(mask.data, cell * MASK_CHANNELS), own = valueAt(thick, cell);
  if (layer === LAYER.hud || layer === LAYER.gap) return null;
  const seen = own > CLOUD.seen && isHidden(frame, cell, layer, valueAt(rows, cell) / own) ? 0 : own;
  const level = levelOf(seen + (cellHash((cell % width) + left, Math.floor(cell / width) + top) - 0.5) * CLOUD.wander);
  if (level === 0) return valueAt(shades, cell) > CLOUD.shadowFrom && layer !== LAYER.body ? [0, 0, CLOUD.shadowBlue, CLOUD.shadowShare] : null;
  const above = cell >= CLOUD.lookUp * width ? valueAt(thick, cell - CLOUD.lookUp * width) : 0, dark = above - seen > CLOUD.darkFrom ? CLOUD.dark : 1, lit = seen - above > CLOUD.litFrom ? CLOUD.lit : dark;
  return [...color.map((value) => value * lit), CLOUD.shares[level] ?? 0];
};

const createAshCloud = (): ((frame: FallFrame) => void) => {
  const canvas = document.createElement('canvas'), now: { cells: CloudCells } = { cells: newCells(0) };
  return (frame) => {
    const { pen, zoom, width, height, night, left, top, scene: { specks } } = frame, brush = canvas.getContext('2d');
    if (specks.length === 0 || !brush) return;
    if (now.cells.thick.length !== width * height) now.cells = newCells(width * height);
    else for (const values of Object.values(now.cells)) values.fill(0);
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    for (const speck of specks) addSpeck(now.cells, frame, speck);
    const { day, night: dark } = CLOUD_COLOR, picture = brush.createImageData(width, height), color: Shade = [day[0] + (dark[0] - day[0]) * night, day[1] + (dark[1] - day[1]) * night, day[2] + (dark[2] - day[2]) * night];
    for (let cell = 0; cell < width * height; cell += 1) {
      if (valueAt(now.cells.thick, cell) <= CLOUD.seen && valueAt(now.cells.shades, cell) <= CLOUD.shadowFrom) continue;
      const paint = paintCell(frame, now.cells, cell, color);
      if (paint) picture.data.set(paint, cell * PIXEL_BYTES);
    }
    brush.putImageData(picture, 0, 0);
    pen.imageSmoothingEnabled = false;
    pen.drawImage(canvas, 0, 0, width * zoom, height * zoom);
    for (const { isHot, x, y, z, age } of specks) {
      if (!isHot) continue;
      const heat = Math.max(0.35, 1 - age / 110), across = Math.round(x - left) * zoom, down = Math.round(y - z - top) * zoom;
      drawGlow(frame, across, down, SPECK_GLOW, heat * (0.5 + 0.5 * night));
      pen.fillStyle = `rgba(255,${Math.round(110 + 110 * heat)},${Math.round(40 + 70 * heat)},1)`;
      pen.fillRect(across, down, zoom, zoom);
    }
  };
};

export { createAshCloud };
