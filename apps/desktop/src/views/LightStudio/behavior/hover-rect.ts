/* @layer renderer-components @kind logic */
import { TILE } from '@app/light-editing';
import type { PixelRect } from '@app/light-editing';
import type { MarkSheet } from './draw-marks.type';
import type { StagePoint, StudioModel } from './light-studio.type';
import { objectAt } from './object-at';
import { AREA_MODES } from '../LightStudio.constants';

const objectRect = (model: StudioModel, hover: StagePoint): PixelRect | null => {
  const hit = objectAt(model.objects, hover);
  if (!hit) return null;
  const { x, y, object } = hit.found;
  return { x, y, width: object.cols * TILE, height: object.rows * TILE };
};

const hoverRect = ({ model, stage, hover }: Pick<MarkSheet, 'model' | 'stage' | 'hover'>): PixelRect | null => {
  if (!hover) return null;
  const x = Math.floor(hover.x / TILE) * TILE, y = Math.floor(hover.y / TILE) * TILE;
  const placing = model.project.objects.find(({ id }) => id === stage.placing);
  if (placing) return { x, y, width: placing.cols * TILE, height: placing.rows * TILE };
  if (stage.tool === 'select') return objectRect(model, hover);
  if (stage.tool !== 'ground') return { x, y, width: TILE, height: TILE };
  const size = AREA_MODES.has(stage.brush.mode) ? 1 : stage.brush.size, back = Math.floor((size - 1) / 2) * TILE;
  return { x: x - back, y: y - back, width: size * TILE, height: size * TILE };
};

export { hoverRect };
