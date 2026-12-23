/* @layer shared-game @kind logic */
import type { NameDeclaration, NameValue, SetNameVariable } from '../variables/types';

const rowOf = (declaration: NameDeclaration, value: NameValue): SetNameVariable => ({
  ...declaration,
  kind: 'name',
  value,
  authored: { ...value, ...(value.forms ? { forms: { ...value.forms } } : {}) },
});

export { rowOf };
