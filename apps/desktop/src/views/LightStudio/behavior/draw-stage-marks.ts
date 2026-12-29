/* @layer renderer-components @kind logic */
import { useLightStageStore } from '@app/stores/light-stage-store';
import { drawGroundMarks } from './draw-ground-marks';
import { drawHoverMarks } from './draw-hover-marks';
import { drawLampMarks } from './draw-lamp-marks';
import type { MarkSheet } from './draw-marks.type';
import { drawObjectMarks } from './draw-object-marks';
import { drawSunDial } from './draw-sun-dial';
import { stageInk } from './stage-ink';
import type { StageScreen } from './stage-screen.type';
import { stageView } from './stage-view';

const drawStageMarks = (canvas: HTMLCanvasElement, screen: StageScreen, size: { width: number; height: number }): void => {
  if (canvas.width !== size.width) canvas.width = size.width;
  if (canvas.height !== size.height) canvas.height = size.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const stage = useLightStageStore.getState();
  const model = screen.modelRef.current;
  const { view } = stage;
  const sheet: MarkSheet = {
    ctx, model, stage, ink: stageInk(canvas), hover: screen.hoverRef.current, draft: screen.draftRef.current,
    box: ({ x, y, width, height }) => {
      const at = stageView.toStage(view, { x, y });
      return [at.x, at.y, width * view.zoom, height * view.zoom];
    },
    spot: (point) => stageView.toStage(view, point),
  };
  ctx.clearRect(0, 0, size.width, size.height);
  ctx.imageSmoothingEnabled = false;
  const { width, height } = model.shot.pixels;
  if (stage.picture !== 'light') ctx.drawImage(stage.picture === 'height' ? model.heights : model.shot.picture, ...sheet.box({ x: 0, y: 0, width, height }));
  if (stage.tool === 'ground') drawGroundMarks(sheet);
  drawHoverMarks(sheet);
  drawObjectMarks(sheet);
  drawLampMarks(sheet);
  if (stage.picture === 'light') drawSunDial(sheet, size);
};

export { drawStageMarks };
