/* @layer bridge-wasm @kind logic */
import { CLOUD, CLOUD_COLOR } from '../ash-field/ash-field.constants';
import { valueAt } from '../snow-land/value-at';
import { addSpeck } from './add-speck';
import { cloudPaint } from './cloud-paint';
import { drawHotSpecks } from './draw-hot-specks';
import { PIXEL_BYTES } from './snow-fall.constants';
import type { CloudCells, FallFrame, Shade } from './snow-fall.type';

const newCells = (count: number): CloudCells => ({ thick: new Float32Array(count), rows: new Float32Array(count), shades: new Float32Array(count) });

const colorAt = (night: number): Shade => {
  const { day, night: dark } = CLOUD_COLOR;
  return [day[0] + (dark[0] - day[0]) * night, day[1] + (dark[1] - day[1]) * night, day[2] + (dark[2] - day[2]) * night];
};

const createAshCloud = (): ((frame: FallFrame) => void) => {
  const canvas = document.createElement('canvas'), now: { cells: CloudCells } = { cells: newCells(0) };

  const fit = (width: number, height: number): CloudCells => {
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    if (now.cells.thick.length !== width * height) now.cells = newCells(width * height);
    for (const values of [now.cells.thick, now.cells.rows, now.cells.shades]) values.fill(0);
    return now.cells;
  };

  const paint = (picture: ImageData, frame: FallFrame, cells: CloudCells): void => {
    const color = colorAt(frame.night);
    for (let cell = 0; cell < cells.thick.length; cell += 1) {
      if (valueAt(cells.thick, cell) <= CLOUD.seen && valueAt(cells.shades, cell) <= CLOUD.shadowFrom) continue;
      const own = cloudPaint(frame, cells, cell, color);
      if (own) picture.data.set(own, cell * PIXEL_BYTES);
    }
  };

  return (frame) => {
    const { pen, zoom, width, height, scene: { specks } } = frame, brush = canvas.getContext('2d');
    if (specks.length === 0 || !brush) return;
    const cells = fit(width, height), picture = brush.createImageData(width, height);
    for (const speck of specks) addSpeck(cells, frame, speck);
    paint(picture, frame, cells);
    brush.putImageData(picture, 0, 0);
    pen.imageSmoothingEnabled = false;
    pen.drawImage(canvas, 0, 0, width * zoom, height * zoom);
    drawHotSpecks(frame);
  };
};

export { createAshCloud };
