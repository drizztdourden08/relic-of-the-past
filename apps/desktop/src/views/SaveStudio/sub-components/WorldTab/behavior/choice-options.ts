/* @layer renderer-components @kind logic */
import type { SelectOption } from '@drizztdourden08/tessera/primitives';
import type { SaveField } from '@rotp/game-core';
import { dynamicText } from '../../../behavior/dynamic-text';

/** The values a choice field can hold by name, plus the value it holds now when the game never writes that one. */
const choiceOptions = ({ choices = [] }: SaveField, held: number): SelectOption[] => {
  const known = choices.map(({ value, nameKey }) => ({ value: String(value), label: dynamicText(nameKey) }));
  return choices.some(({ value }) => value === held) ? known : [...known, { value: String(held), label: String(held) }];
};

export { choiceOptions };
