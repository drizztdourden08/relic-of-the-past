/* @layer bridge-wasm @kind logic */
import type { OutdoorDoor } from '@rotp/game-data';
import type { AreaPixels } from '../area-tiles';
import { holePixels } from './hole-pixels';
import { widestHole } from './widest-hole';
import { LEAST_HOLE_PX } from './windows.constants';
import type { OpenHole } from './windows.type';

const openHole = (door: OutdoorDoor, area: AreaPixels): OpenHole | null => {
  const { box, isHole } = holePixels(door, area), cells = widestHole(isHole, box.width);
  if (cells.length < LEAST_HOLE_PX) return null;
  const pixels = cells.map((cell) => ({ x: box.x + (cell % box.width), y: box.y + Math.floor(cell / box.width) }));
  const across = pixels.map(({ x }) => x), down = pixels.map(({ y }) => y);
  return { left: Math.min(...across), right: Math.max(...across), top: Math.min(...down), bottom: Math.max(...down), pixels };
};

export { openHole };
