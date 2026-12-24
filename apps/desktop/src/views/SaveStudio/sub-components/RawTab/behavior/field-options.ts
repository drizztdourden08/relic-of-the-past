/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';
import { valueName } from '../../../behavior/value-name';
import type { FieldOption } from '../RawTab.type';

const fieldOptions = (field: SaveField): readonly FieldOption[] => {
  if (field.kind === 'flag') return [0, 1].map((value) => ({ value, label: valueName(field, value) }));
  return (field.choices ?? []).map(({ value }) => ({ value, label: valueName(field, value) }));
};

export { fieldOptions };
