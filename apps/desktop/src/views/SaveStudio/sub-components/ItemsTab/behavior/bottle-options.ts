/* @layer renderer-components @kind logic */
import type { SelectOption } from '@drizztdourden08/tessera/primitives';
import { fieldById } from '@rotp/game-core';
import { dynamicText } from '../../../behavior/dynamic-text';

const bottleOptions = (fieldId: string, held: number): SelectOption[] => {
  const choices = fieldById(fieldId)?.choices ?? [];
  const known = choices.map(({ value, nameKey }) => ({ value: String(value), label: dynamicText(nameKey) }));
  return choices.some(({ value }) => value === held) ? known : [...known, { value: String(held), label: String(held) }];
};

export { bottleOptions };
