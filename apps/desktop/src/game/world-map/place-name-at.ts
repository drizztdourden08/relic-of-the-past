/* @layer renderer-lib @kind logic */
import { getLocation, screenForGameId } from '@rotp/game-data';
import type { MapSave } from '@rotp/game-data';
import type { WorldMapSide } from '@rotp/game-core';
import { placeName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { DARK_AREA, LAND_START } from './world-page.constants';
import { SCREEN_ON_MAP, SCREENS_PER_LINE } from './world-lists.constants';

const nameOf = (save: MapSave, screen: number): string | null => {
  const record = save.isScreenVisited(screen) ? screenForGameId({ kind: 'overworld', screen }) : null;
  return record ? inGameLanguage(() => placeName(getLocation(record.locationId))) : null;
};

const placeNameAt = (save: MapSave, side: WorldMapSide): ((spot: { x: number; y: number }) => string | null) => {
  const known = new Map<number, string | null>();
  const line = (at: number): number => Math.floor((at - LAND_START) / SCREEN_ON_MAP);
  return ({ x, y }) => {
    const [column, row] = [line(x), line(y)];
    if (Math.min(column, row) < 0 || Math.max(column, row) >= SCREENS_PER_LINE) return null;
    const screen = (side === 'dark' ? DARK_AREA : 0) + row * SCREENS_PER_LINE + column;
    const name = known.has(screen) ? known.get(screen) ?? null : nameOf(save, screen);
    known.set(screen, name);
    return name;
  };
};

export { placeNameAt };
