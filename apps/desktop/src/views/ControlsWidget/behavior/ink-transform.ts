/* @layer renderer-widgets @kind logic */
import type { FigureSize, InkBounds } from '../ControlsWidget.type';

const inkTransform = (room: FigureSize, ink: InkBounds): string => {
  const scale = Math.min(room.width / ink.width, room.height / ink.height);
  const left = (room.width - ink.width * scale) / 2 - ink.x * scale;
  const top = (room.height - ink.height * scale) / 2 - ink.y * scale;
  return `translate(${left}px, ${top}px) scale(${scale})`;
};

export { inkTransform };
