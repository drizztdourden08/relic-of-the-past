/* @layer renderer-components @kind logic */
import { dynamicText } from '../../../behavior/dynamic-text';
import { fieldName } from '../../../behavior/field-name';
import { hexOffset } from '../../../behavior/hex-offset';
import { GROUP_KEY, UNNAMED_KEY } from '../RawTab.constants';
import type { RawEntry, RawRow } from '../RawTab.type';

/** A row with the words it is shown and searched by: its name, its group and its offset. */
const rawEntry = (row: RawRow): RawEntry => {
  const { field, offset } = row;
  const name = field === null ? dynamicText(UNNAMED_KEY) : fieldName(field);
  const group = field === null ? '' : dynamicText(GROUP_KEY[field.group]);
  return { ...row, name, group, search: `${name} ${group} ${field?.group ?? ''} ${hexOffset(offset)}`.toLowerCase() };
};

export { rawEntry };
