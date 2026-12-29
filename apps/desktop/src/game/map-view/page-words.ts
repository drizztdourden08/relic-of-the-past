/* @layer renderer-lib @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { getDungeon, getLocation, getScreen } from '@rotp/game-data';
import type { DungeonMap, DungeonMapRoom } from '@rotp/game-data';
import { placeName, screenName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { floorName } from './floor-name';
import { nameInside } from './name-inside';
import type { PageWords } from './map-page.type';

const roomName = ({ screen, name = '' }: DungeonMapRoom): string => {
  return screen === null ? name : inGameLanguage(() => screenName(getScreen(screen)));
};

const dungeonNameOf = ({ dungeon, rooms }: DungeonMap, room: number): string => {
  if (dungeon !== null) return inGameLanguage(() => placeName(getDungeon(dungeon)));
  const screen = rooms[room]?.screen;
  return screen ? inGameLanguage(() => placeName(getLocation(getScreen(screen).locationId))) : '';
};

const pageWords = (map: DungeonMap, room: number, t: I18n['t']): PageWords => {
  const dungeonName = dungeonNameOf(map, room);
  return {
    dungeonName, notSeen: t('hud:map.not-seen'),
    roomName: (one) => nameInside(roomName(one), dungeonName), floorName: (floor) => floorName(map.floors[floor], t),
  };
};

export { pageWords };
