/* @layer renderer-components @kind logic */
import { gameIdLabel, getDungeonByGameId, getScreen, screenIdForGameId } from '@rotp/game-data';
import type { GameScreenId } from '@rotp/game-data';
import type { SaveField } from '@rotp/game-core';
import { placeName, screenName } from '@app/game/record-text';
import { dynamicText } from '../../../behavior/dynamic-text';
import { fieldName } from '../../../behavior/field-name';
import { hexOffset } from '../../../behavior/hex-offset';
import { DARK_WORLD_FIRST_AREA, WORLD_KEY } from '../FlagsTab.constants';
import type { FlagSource, LineWords } from '../FlagsTab.type';
import { palaceOfRoom } from './room-palaces';

const screenWords = (gameId: GameScreenId, place: string): LineWords => {
  const id = screenIdForGameId(gameId);
  return id === null ? { id: gameIdLabel(gameId), name: '', place } : { id, name: screenName(getScreen(id)), place };
};

const roomWords = (room: number): LineWords => {
  const palace = palaceOfRoom(room);
  const dungeon = palace === undefined ? undefined : getDungeonByGameId({ palaceIndex: palace });
  return screenWords({ kind: 'room', room, palace }, dungeon ? placeName(dungeon) : '');
};

const areaWords = (screen: number): LineWords => (
  screenWords({ kind: 'overworld', screen }, dynamicText(screen < DARK_WORLD_FIRST_AREA ? WORLD_KEY.light : WORLD_KEY.dark))
);

/** The id, the name and the place of a line: the screen record of a room or an area, the field name of a ledger byte. */
const lineWords = (source: FlagSource, index: number, field: SaveField): LineWords => {
  if (source === 'rooms') return roomWords(index);
  if (source === 'overworld') return areaWords(index);
  return { id: hexOffset(field.offset), name: fieldName(field), place: '' };
};

export { lineWords };
