/* @layer renderer-components @kind logic */
import { dungeonForPalaceIndex, getRegion } from '@rotp/game-data';
import type { SaveField } from '@rotp/game-core';
import { placeName } from '@app/game/record-text';
import { DUNGEON_NUMBER_KEY, PALACE_STEP, SEWERS_PALACE_INDEX, SEWERS_REGION_ID } from '../SaveStudio.constants';
import { dynamicText } from './dynamic-text';

const dungeonName = (palaceIndex: number): string => {
  const dungeon = dungeonForPalaceIndex(palaceIndex);
  if (dungeon === undefined) return dynamicText(DUNGEON_NUMBER_KEY, { n: palaceIndex / PALACE_STEP + 1 });
  const name = placeName(dungeon);
  return palaceIndex === SEWERS_PALACE_INDEX ? `${name} (${placeName(getRegion(SEWERS_REGION_ID))})` : name;
};

const fieldName = (field: SaveField): string => {
  const { nameKey, nameArgs, palaceIndex } = field;
  return dynamicText(nameKey, palaceIndex === undefined ? nameArgs : { ...nameArgs, dungeon: dungeonName(palaceIndex) });
};

export { fieldName };
