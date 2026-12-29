/* @layer renderer-lib @kind logic */
import { getLocation, screenForGameId } from '@rotp/game-data';
import type { MapSave } from '@rotp/game-data';
import type { WorldMapSide } from '@rotp/game-core';
import { placeName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { DARK_AREA, LAND_START } from './world-page.constants';
import { SCREEN_ON_MAP, SCREENS_PER_LINE } from './world-lists.constants';
import type { WorldPlaceName } from './world-lists.type';

const middleOf = (spots: readonly number[]): number => spots.reduce((sum, spot) => sum + spot, 0) / spots.length;

const placeNames = (save: MapSave, side: WorldMapSide): WorldPlaceName[] => {
  const first = side === 'dark' ? DARK_AREA : 0;
  const screensOf = new Map<string, number[]>();
  for (let screen = 0; screen < DARK_AREA; screen++) {
    const record = save.isScreenVisited(first + screen) ? screenForGameId({ kind: 'overworld', screen: first + screen }) : null;
    if (record) screensOf.set(record.locationId, [...(screensOf.get(record.locationId) ?? []), screen]);
  }
  const at = (line: number): number => LAND_START + (line + 0.5) * SCREEN_ON_MAP;
  return [...screensOf].map(([id, screens]) => ({
    id,
    name: inGameLanguage(() => placeName(getLocation(id))),
    x: middleOf(screens.map((screen) => at(screen % SCREENS_PER_LINE))),
    y: middleOf(screens.map((screen) => at(Math.floor(screen / SCREENS_PER_LINE)))),
  }));
};

export { placeNames };
