/* @layer shared-game @kind logic */
import type { NameDeclaration, SetNameVariable } from '../../variables/types';

const declarationOf = (row: SetNameVariable): NameDeclaration => {
  const { key, category, label, origin, menuSlots, records, note } = row;
  return { key, category, label, origin, menuSlots, records, ...(note === undefined ? {} : { note }) };
};

export { declarationOf };
