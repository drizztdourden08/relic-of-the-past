/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';
import { dynamicText } from '../../../behavior/dynamic-text';
import { fieldName } from '../../../behavior/field-name';
import { CRYSTAL_KEY } from '../DungeonsTab.constants';

const prizeName = (prize: SaveField): string => (
  prize.palaceIndex === undefined ? fieldName(prize) : dynamicText(CRYSTAL_KEY, prize.nameArgs)
);

export { prizeName };
