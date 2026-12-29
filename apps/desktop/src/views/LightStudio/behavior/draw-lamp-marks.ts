/* @layer renderer-components @kind logic */
import type { MarkSheet } from './draw-marks.type';
import { lampPlaces } from './lamp-places';

const drawLampMarks = ({ ctx, ink, model, stage, spot }: MarkSheet): void => {
  for (const lamp of lampPlaces(model)) {
    const isPicked = stage.selection?.kind === 'lamp' && stage.selection.id === lamp.id && lamp.owner === null;
    const at = spot({ x: lamp.x, y: lamp.y - lamp.height });
    ctx.strokeStyle = isPicked ? ink.accent : ink.quiet;
    ctx.fillStyle = lamp.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(at.x, at.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (!isPicked) continue;
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.arc(at.x, at.y, lamp.radius * stage.view.zoom, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

export { drawLampMarks };
