/* @layer shared-storage @kind logic */
import type { LanguageSet, LegacyVariable as Variable } from '../../messages';
import { mergeVariableMeta, variablesFromNameTables } from '../../messages';

const variablesOf = (set: LanguageSet): Variable[] =>
  mergeVariableMeta(variablesFromNameTables(set.glossary, set.names), set.variables);

export { variablesOf };
