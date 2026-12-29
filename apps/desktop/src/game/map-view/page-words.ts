/* @layer renderer-lib @kind logic */
import { getLocation, getScreen } from '@rotp/game-data';
import type { DungeonMap, DungeonMapRoom } from '@rotp/game-data';
import { placeName, screenName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import type { PageWords } from './map-page.type';

const roomName = ({ screen, name = '' }: DungeonMapRoom): string => {
  return screen === null ? name : inGameLanguage(() => screenName(getScreen(screen)));
};

const dungeonNameOf = (room: DungeonMapRoom | undefined): string => {
  const screen = room?.screen;
  return screen ? inGameLanguage(() => placeName(getLocation(getScreen(screen).locationId))) : '';
};

const pageWords = (map: DungeonMap, room: number, notSeen: string): PageWords => (
  { roomName, notSeen, dungeonName: dungeonNameOf(map.rooms[room]) }
);

export { pageWords };
