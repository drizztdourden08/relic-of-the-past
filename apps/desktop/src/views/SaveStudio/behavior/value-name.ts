/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';
import { OFF_KEY, ON_KEY } from '../SaveStudio.constants';
import { dynamicText } from './dynamic-text';

const valueName = (field: SaveField, value: number): string => {
  if (field.kind === 'flag') return dynamicText(value === 0 ? OFF_KEY : ON_KEY);
  const choice = field.choices?.find((entry) => entry.value === value);
  return choice ? dynamicText(choice.nameKey) : String(value);
};

export { valueName };
