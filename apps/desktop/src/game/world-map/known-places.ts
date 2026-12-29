/* @layer renderer-lib @kind logic */
import { getLocation, screenForGameId } from '@rotp/game-data';
import type { MapSave, ScreenRecord } from '@rotp/game-data';
import type { WorldMapSide } from '@rotp/game-core';
import type { WorldPlace } from '@app/compounds/HudWorldMap';
import { placeName, screenName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { DARK_AREA, LAND_START } from './world-page.constants';
import { QUARTER_NAME, SCREEN_ON_MAP, SCREENS_PER_LINE } from './world-lists.constants';

const middleOf = (screens: readonly number[]): Omit<WorldPlace, 'name'> => {
  const middle = (lines: readonly number[]): number =>
    LAND_START + (lines.reduce((sum, line) => sum + line + 0.5, 0) / lines.length) * SCREEN_ON_MAP;
  return {
    x: middle(screens.map((screen) => screen % SCREENS_PER_LINE)),
    y: middle(screens.map((screen) => Math.floor(screen / SCREENS_PER_LINE))),
  };
};

const recordsOf = (side: WorldMapSide): { screen: number; record: ScreenRecord }[] =>
  Array.from({ length: DARK_AREA }, (_, screen) => screen).flatMap((screen) => {
    const record = screenForGameId({ kind: 'overworld', screen: screen + (side === 'dark' ? DARK_AREA : 0) });
    return record ? [{ screen, record }] : [];
  });

const knownPlaces = (save: MapSave, side: WorldMapSide): WorldPlace[] => {
  const all = recordsOf(side);
  const visited = all.filter(({ screen }) => save.isScreenVisited(screen + (side === 'dark' ? DARK_AREA : 0)));
  const regions = [...new Set(visited.map(({ record }) => record.locationId))]
    .map((id) => ({ id, screens: all.filter(({ record }) => record.locationId === id).map(({ screen }) => screen) }))
    .sort((one, other) => other.screens.length - one.screens.length)
    .map(({ id, screens }) => ({ name: inGameLanguage(() => placeName(getLocation(id))), ...middleOf(screens) }));
  const single = visited
    .filter(({ record }) => !QUARTER_NAME.test(record.name))
    .map(({ screen, record }) => ({ name: inGameLanguage(() => screenName(record)), ...middleOf([screen]) }))
    .filter(({ name }) => !regions.some((region) => region.name === name));
  return [...regions, ...single];
};

export { knownPlaces };
