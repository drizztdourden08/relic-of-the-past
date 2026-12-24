/* @layer renderer-components @kind logic */
import { getDungeonByGameId } from '@rotp/game-data';
import type { SaveField } from '@rotp/game-core';
import { placeName } from '@app/game/record-text';
import { DUNGEON_NUMBER_KEY, PALACE_STEP } from '../SaveStudio.constants';
import { dynamicText } from './dynamic-text';

const dungeonName = (palaceIndex: number): string => {
  const dungeon = getDungeonByGameId({ palaceIndex });
  return dungeon ? placeName(dungeon) : dynamicText(DUNGEON_NUMBER_KEY, { n: palaceIndex / PALACE_STEP + 1 });
};

const fieldName = (field: SaveField): string => {
  const { nameKey, nameArgs, palaceIndex } = field;
  return dynamicText(nameKey, palaceIndex === undefined ? nameArgs : { ...nameArgs, dungeon: dungeonName(palaceIndex) });
};

export { fieldName };
