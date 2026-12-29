/* @layer renderer-widgets @kind logic */
import { NAMES_ROOM } from '../ControlsWidget.constants';
import type { FigureSize } from '../ControlsWidget.type';

const namedSize = ({ width, height }: FigureSize): FigureSize => {
  const share = Math.max(NAMES_ROOM.width / width, NAMES_ROOM.height / height);
  return { width: Math.round(width * share), height: Math.round(height * share) };
};

export { namedSize };
