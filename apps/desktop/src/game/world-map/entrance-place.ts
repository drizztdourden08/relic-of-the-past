/* @layer renderer-lib @kind logic */
import type { WorldMap } from '@rotp/game-data';
import type { OutdoorPlace } from '@rotp/game-core';
import { CELL_PIXELS, SCREEN_PIXELS, SCREENS_PER_LINE } from './world-lists.constants';

const entrancePlace = (map: WorldMap, side: OutdoorPlace['side'], entrance: number): OutdoorPlace | null => {
  for (const [key, { entrances, holes }] of Object.entries(map.screens)) {
    const door = [...entrances, ...holes].find((way) => way.entrance === entrance);
    if (!door) continue;
    const screen = Number(key) % (SCREENS_PER_LINE * SCREENS_PER_LINE);
    const [column, line] = [screen % SCREENS_PER_LINE, Math.floor(screen / SCREENS_PER_LINE)];
    return { side, x: column * SCREEN_PIXELS + door.at[0] * CELL_PIXELS, y: line * SCREEN_PIXELS + door.at[1] * CELL_PIXELS };
  }
  return null;
};

export { entrancePlace };
