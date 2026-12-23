/* @layer renderer-components @kind logic */
import { fieldById } from '@rotp/game-core';
import type { LabelArgs, SaveField } from '@rotp/game-core';
import { dynamicText } from './dynamic-text';
import { fieldName } from './field-name';
import { valueName } from './value-name';

const named = (field: SaveField, value: string | number | undefined): string | number | undefined => (
  typeof value === 'number' ? valueName(field, value) : value
);

/** The line of a change: its label with the field's name and the two values spelled out. */
const changeLabel = ({ labelKey, labelArgs, fieldId }: { labelKey: string; labelArgs?: LabelArgs; fieldId?: string }): string => {
  const field = fieldId === undefined ? null : fieldById(fieldId);
  if (field === null) return dynamicText(labelKey, labelArgs);
  return dynamicText(labelKey, {
    ...labelArgs,
    field: fieldName(field),
    from: named(field, labelArgs?.from),
    to: named(field, labelArgs?.to),
  });
};

export { changeLabel };
