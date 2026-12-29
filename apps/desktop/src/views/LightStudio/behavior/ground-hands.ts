/* @layer renderer-components @kind logic */
import { brushCells, changeScreen, fillCells, paintLevel, screenOf, TILE } from '@app/light-editing';
import type { StageDrag, StagePress, StageToolHands } from './stage-tool.type';
import { AREA_MODES, GROUND_VALUES } from '../LightStudio.constants';

const paint = ({ model, stage, at, change }: StagePress): StageDrag => {
  const { project, shot } = model;
  const { brush } = stage;
  const tile = { col: Math.floor(at.x / TILE), row: Math.floor(at.y / TILE) };
  const value = GROUND_VALUES[brush.mode];
  const cells = AREA_MODES.has(brush.mode)
    ? fillCells(shot.pixels, screenOf(project, shot.area).levels, tile)
    : brushCells(shot.pixels, tile, brush.size);
  change(changeScreen(project, shot.area, (screen) => paintLevel(screen, shot.pixels.cols, cells, value === 'level' ? brush.level : value)), 'ground');
  return { kind: 'paint' };
};

const groundHands: StageToolHands = {
  down: paint,
  move: (press) => (AREA_MODES.has(press.stage.brush.mode) ? press.drag : paint(press)),
};

export { groundHands };
