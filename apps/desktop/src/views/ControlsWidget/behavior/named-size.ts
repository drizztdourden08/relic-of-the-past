/* @layer renderer-widgets @kind logic */
import { NAMES_LARGEST, NAMES_ROOM } from '../ControlsWidget.constants';
import type { FigureSize } from '../ControlsWidget.type';

const namedSize = ({ width, height }: FigureSize): FigureSize => {
  const share = Math.max(NAMES_ROOM.width / width, NAMES_ROOM.height / height, 1 / NAMES_LARGEST);
  return { width: width * share, height: height * share };
};

export { namedSize };
