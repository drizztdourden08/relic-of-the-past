/* @layer bridge-wasm @kind logic */
import { areaRect } from '../places/area-rect';
import { areasIn } from '../places/areas-in';
import { placeSources } from './place-sources';

const openBeside = (area: number): readonly number[] => {
  const { x, y, width, height } = areaRect(area);
  return areasIn({ x: x - 1, y: y - 1, width: width + 2, height: height + 2 }, area).filter((next) => placeSources.isOpen(area, next));
};

export { openBeside };
