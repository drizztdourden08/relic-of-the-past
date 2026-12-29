/* @layer renderer-lib @kind logic */
import { getLocation, screenForGameId } from '@rotp/game-data';
import type { LocationRecord, MapSave } from '@rotp/game-data';
import type { WorldMapSide } from '@rotp/game-core';
import type { WorldPlace } from '@app/compounds/HudWorldMap';
import { placeName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { DARK_AREA, LAND_START } from './world-page.constants';
import { SCREEN_ON_MAP, SCREENS_PER_LINE } from './world-lists.constants';

const middleOf = (lines: readonly number[]): number =>
  LAND_START + (lines.reduce((sum, line) => sum + line + 0.5, 0) / lines.length) * SCREEN_ON_MAP;

const knownPlaces = (save: MapSave, side: WorldMapSide): WorldPlace[] => {
  const first = side === 'dark' ? DARK_AREA : 0;
  const screensOf = new Map<LocationRecord['id'], number[]>();
  for (let screen = 0; screen < DARK_AREA; screen++) {
    const record = save.isScreenVisited(first + screen) ? screenForGameId({ kind: 'overworld', screen: first + screen }) : null;
    if (record) screensOf.set(record.locationId, [...(screensOf.get(record.locationId) ?? []), screen]);
  }
  return [...screensOf]
    .sort(([, one], [, other]) => other.length - one.length)
    .map(([id, screens]) => ({
      name: inGameLanguage(() => placeName(getLocation(id))),
      x: middleOf(screens.map((screen) => screen % SCREENS_PER_LINE)),
      y: middleOf(screens.map((screen) => Math.floor(screen / SCREENS_PER_LINE))),
    }));
};

export { knownPlaces };
