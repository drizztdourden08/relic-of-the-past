/* @layer renderer-components @kind logic */
import { brushCells, changeScreen, fillCells, paintLevel, screenOf, TILE } from '@app/light-editing';
import type { StageDrag, StagePress, StageToolHands } from './stage-tool.type';

const VALUES = { brush: 'level', fill: 'level', slope: null, erase: 'none' } as const;

const paint = ({ model, stage, at, change }: StagePress): StageDrag => {
  const { project, shot } = model;
  const { brush } = stage;
  const tile = { col: Math.floor(at.x / TILE), row: Math.floor(at.y / TILE) };
  const value = VALUES[brush.mode];
  const cells = brush.mode === 'fill'
    ? fillCells(shot.pixels, screenOf(project, shot.area).levels, tile)
    : brushCells(shot.pixels, tile, brush.size);
  change(changeScreen(project, shot.area, (screen) => paintLevel(screen, shot.pixels.cols, cells, value === 'level' ? brush.level : value)), 'ground');
  return { kind: 'paint' };
};

const groundHands: StageToolHands = {
  down: paint,
  move: (press) => (press.stage.brush.mode === 'fill' ? press.drag : paint(press)),
};

export { groundHands };
