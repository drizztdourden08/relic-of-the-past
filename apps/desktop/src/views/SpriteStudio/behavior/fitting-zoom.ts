/* @layer renderer-lib @kind logic */
import { STAGE_SHARE, ZOOM_STEPS } from '../SpriteStudio.constants';
import type { PictureLayout } from './studio-art.type';

const fittingZoom = ({ height }: PictureLayout, windowHeight: number): number => {
  const [smallest = 1] = ZOOM_STEPS;
  return ZOOM_STEPS.filter((zoom) => zoom * height <= windowHeight * STAGE_SHARE).at(-1) ?? smallest;
};

export { fittingZoom };
