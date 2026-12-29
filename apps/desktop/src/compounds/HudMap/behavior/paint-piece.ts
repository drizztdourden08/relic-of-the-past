/* @layer renderer-hud @kind logic */
import { CELL_PIXELS, EDGE_CELLS, PAD_CELLS, SCREEN_CELLS } from '../HudMap.constants';
import { toneRuns } from './tone-runs';
import type { MapLook, MapPiece, PaintedPiece, ToneRun } from '../HudMap.type';

const SIDE = (SCREEN_CELLS + 2 * PAD_CELLS) * CELL_PIXELS;

const painted = (runs: readonly ToneRun[], grow: number, colorOf: (run: ToneRun) => string): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = SIDE;
  canvas.height = SIDE;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const more = grow * CELL_PIXELS;
  runs.forEach((run) => {
    ctx.fillStyle = colorOf(run);
    ctx.fillRect(
      (run.from + PAD_CELLS) * CELL_PIXELS - more, (run.y + PAD_CELLS) * CELL_PIXELS - more,
      run.cells * CELL_PIXELS + 2 * more, CELL_PIXELS + 2 * more,
    );
  });
  return canvas;
};

const paintPiece = ({ rows, focus }: MapPiece, look: MapLook): PaintedPiece => {
  const runs = toneRuns(rows);
  const edge = focus ? look.focus ?? look.edge : look.edge;
  return {
    floor: painted(runs, 0, ({ tone }) => look[tone]),
    edge: edge === null ? null : painted(runs, EDGE_CELLS, () => edge),
  };
};

export { paintPiece };
