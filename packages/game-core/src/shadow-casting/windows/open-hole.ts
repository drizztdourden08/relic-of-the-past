/* @layer bridge-wasm @kind logic */
import type { OutdoorDoor } from '@rotp/game-data';
import type { AreaPixels } from '../area-tiles';
import { holePixels } from './hole-pixels';
import { widestHole } from './widest-hole';
import { THIN_HOLE, WIDE_HOLE } from './windows.constants';
import type { OpenHole } from './windows.type';

const openHole = (door: OutdoorDoor, area: AreaPixels): OpenHole | null => {
  const { core, least } = door.kind.thin ? THIN_HOLE : WIDE_HOLE, { box, isHole } = holePixels(door, area), cells = widestHole(isHole, box.width, core);
  if (cells.length < least) return null;
  const pixels = cells.map((cell) => ({ x: box.x + (cell % box.width), y: box.y + Math.floor(cell / box.width) }));
  const across = pixels.map(({ x }) => x), down = pixels.map(({ y }) => y);
  return { left: Math.min(...across), right: Math.max(...across), top: Math.min(...down), bottom: Math.max(...down), pixels };
};

export { openHole };
