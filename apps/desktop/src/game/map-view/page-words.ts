/* @layer renderer-lib @kind logic */
import { getDungeon, getLocation, getScreen } from '@rotp/game-data';
import type { DungeonMap, DungeonMapRoom } from '@rotp/game-data';
import { placeName, screenName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import type { PageWords } from './map-page.type';

const roomName = ({ screen, name = '' }: DungeonMapRoom): string => {
  return screen === null ? name : inGameLanguage(() => screenName(getScreen(screen)));
};

const dungeonNameOf = ({ dungeon, rooms }: DungeonMap, room: number): string => {
  if (dungeon !== null) return inGameLanguage(() => placeName(getDungeon(dungeon)));
  const screen = rooms[room]?.screen;
  return screen ? inGameLanguage(() => placeName(getLocation(getScreen(screen).locationId))) : '';
};

const pageWords = (map: DungeonMap, room: number, notSeen: string): PageWords => (
  { roomName, notSeen, dungeonName: dungeonNameOf(map, room) }
);

export { pageWords };
