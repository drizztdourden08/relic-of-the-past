/* @layer renderer-hud @kind logic */
import type { WorldMapSight } from '@rotp/game-core';
import { REDUCED_MOTION } from '../HudWorldMap.constants';
import type { HudWorldMapProps, WorldSpotPress } from '../HudWorldMap.type';
import { drawCursorPlace } from './draw-cursor-place';
import { drawNextGlow } from './draw-next-glow';
import { drawWorldMarks } from './draw-world-marks';
import { drawWorldPins } from './draw-world-pins';
import { placeMarks } from './place-marks';
import { signGrowth } from './sign-growth';

const paintWorldSigns = (
  over: CanvasRenderingContext2D, { view, pinSize, width }: Pick<HudWorldMapProps, 'view' | 'pinSize' | 'width'>,
  { sight, now, hover }: { sight: WorldMapSight; now: number; hover: WorldSpotPress | null },
): void => {
  const { canvas } = over;
  const pin = pinSize * (canvas.width / width);
  drawWorldPins(over, view.pins, sight, pin);
  const size = pin * signGrowth(sight);
  const board = { width: canvas.width, height: canvas.height, sight, size };
  const placed = placeMarks(view.marks, board);
  drawNextGlow(over, placed, { size, now, isStill: window.matchMedia(REDUCED_MOTION).matches });
  drawWorldMarks(over, placed, { size, now, pictureOf: view.pictureOf });
  drawCursorPlace(over, view, hover, { ...board, size: pin });
};

export { paintWorldSigns };
