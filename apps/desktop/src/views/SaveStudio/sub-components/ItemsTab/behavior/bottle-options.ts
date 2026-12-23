/* @layer renderer-components @kind logic */
import type { SelectOption } from '@drizztdourden08/tessera/primitives';
import { fieldById } from '@rotp/game-core';
import { dynamicText } from '../../../behavior/dynamic-text';

/** The contents a bottle slot can hold, plus the value it holds now when the game never writes that one. */
const bottleOptions = (fieldId: string, held: number): SelectOption[] => {
  const choices = fieldById(fieldId)?.choices ?? [];
  const known = choices.map(({ value, nameKey }) => ({ value: String(value), label: dynamicText(nameKey) }));
  return choices.some(({ value }) => value === held) ? known : [...known, { value: String(held), label: String(held) }];
};

export { bottleOptions };
