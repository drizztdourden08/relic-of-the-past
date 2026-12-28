/* @layer shared-game @kind logic */
import type { NameDeclaration, SetNameVariable } from '../../variables/types';

const declarationOf = (row: SetNameVariable, known?: NameDeclaration): NameDeclaration => {
  const { key, category, label, origin, note } = row;
  const { menuSlots, records } = known ?? row;
  return { key, category, label, origin, menuSlots, records, ...(note === undefined ? {} : { note }) };
};

export { declarationOf };
