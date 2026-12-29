/* @layer renderer-hud @kind logic */
import { REDUCED_MOTION } from '../HudWorldMap.constants';
import type { HudWorldMapProps } from '../HudWorldMap.type';
import { cursorPoint } from './cursor-point';
import { drawCursor } from './draw-cursor';
import { drawNextGlow } from './draw-next-glow';
import { drawPlaceName } from './draw-place-name';
import { drawWorldMarks } from './draw-world-marks';
import { drawWorldPins } from './draw-world-pins';
import { placeMarks } from './place-marks';
import { signGrowth } from './sign-growth';
import type { SignMoment } from './world-painter.type';

const paintWorldSigns = (
  over: CanvasRenderingContext2D, { view, pinSize, width }: Pick<HudWorldMapProps, 'view' | 'pinSize' | 'width'>,
  { sight, now, hover, paintNames }: SignMoment,
): void => {
  const { canvas } = over;
  const pin = pinSize * (canvas.width / width);
  const size = pin * signGrowth(sight);
  const board = { width: canvas.width, height: canvas.height, sight, size };
  const placed = placeMarks(view.marks, board);
  const cursor = cursorPoint(over, view, hover, { ...board, size: pin });
  over.clearRect(0, 0, canvas.width, canvas.height);
  paintNames(over, view, { sight, pin, told: cursor?.label ?? null });
  drawWorldPins(over, view.pins, sight, pin);
  drawNextGlow(over, placed, { size, now, isStill: window.matchMedia(REDUCED_MOTION).matches });
  drawWorldMarks(over, placed, { size, now, pictureOf: view.pictureOf });
  if (cursor?.hasRing) drawCursor(over, cursor.point);
  if (cursor?.label) drawPlaceName(over, cursor.label);
};

export { paintWorldSigns };
