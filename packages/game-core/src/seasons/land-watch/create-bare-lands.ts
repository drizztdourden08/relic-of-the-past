/* @layer bridge-wasm @kind logic */
import { areaRect } from '../../fluid/places/area-rect';
import { FIRST_SPECIAL_AREA } from '../../shadow-casting/core-frame/core-frame.constants';
import type { LandSize } from './land-watch.type';

const createBareLands = <Land extends { area: number }>(make: (size: LandSize) => Land): ((areas: readonly number[]) => readonly Land[]) => {
  const known = new Map<number, Land>();
  return (areas) => {
    for (const area of known.keys()) if (!areas.includes(area)) known.delete(area);
    return areas.filter((area) => area >= 0 && area < FIRST_SPECIAL_AREA).map((area) => {
      const { width, height } = areaRect(area), land = known.get(area) ?? make({ area, width, height });
      known.set(area, land);
      return land;
    });
  };
};

export { createBareLands };
