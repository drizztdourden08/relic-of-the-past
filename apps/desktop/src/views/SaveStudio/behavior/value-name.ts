/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';
import { OFF_KEY, ON_KEY } from '../SaveStudio.constants';
import { dynamicText } from './dynamic-text';

/** A field value as the player reads it: the choice it stands for, on or off for a flag, else the number. */
const valueName = (field: SaveField, value: number): string => {
  if (field.kind === 'flag') return dynamicText(value === 0 ? OFF_KEY : ON_KEY);
  const choice = field.choices?.find((entry) => entry.value === value);
  return choice ? dynamicText(choice.nameKey) : String(value);
};

export { valueName };
