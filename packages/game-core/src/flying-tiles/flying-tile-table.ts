/* @layer bridge-wasm @kind logic */
import { FLYING_TILE_DESIGNS, drawingOf, drawnTiles, risingTiles } from '@rotp/features';
import type { FlyingTileDesign } from '@rotp/features';
import { DRAW_STEP_COUNT, FRAMES_PER_WAIT_STEP, LOOK_SHIFT, NO_LAYOUT } from './flying-tiles.constants';

const layoutBytes = (rows: readonly string[] | null, design: FlyingTileDesign): number[] => {
  if (rows === null) return [NO_LAYOUT];
  const { draws, rises, waits } = design;
  const drawing = drawingOf(rows);
  const rising = risingTiles(drawing, rises);
  const cells = new Array<number>(drawing.width * drawing.height).fill(0);
  for (const { x, y, step, look } of drawnTiles(drawing, draws)) cells[y * drawing.width + x] = step | (look << LOOK_SHIFT);
  const waitOf = (index: number): number => (index === 0 ? 0 : waits[(index - 1) % waits.length] ?? 0);
  return [
    drawing.width, drawing.height, DRAW_STEP_COUNT, rising.length,
    ...cells,
    ...rising.flatMap(({ x, y }) => [x, y]),
    ...rising.map((_, index) => Math.round(waitOf(index) / FRAMES_PER_WAIT_STEP)),
  ];
};

const designBytes = (design: FlyingTileDesign): number[] => [...layoutBytes(design.wide, design), ...layoutBytes(design.small, design)];

const flyingTileTable = (): Uint8Array => Uint8Array.from(FLYING_TILE_DESIGNS.flatMap(designBytes));

export { flyingTileTable };
