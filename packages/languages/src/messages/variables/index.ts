/* @layer shared-game @kind barrel */
export { ENGINE_SAMPLES, NUMBER_KEY, PLAYER_NAME_KEY } from './builtin';
export { findHardcoded } from './find-hardcoded';
export { nameTablesFromVariables } from './name-tables-from-variables';
export { variablesFromNameTables } from './variables-from-name-tables';
export { mergeVariableMeta } from './merge-meta';
export { resolve } from './resolve';
export { engineVariables } from './builtin';
export type {
  EngineVariable,
  FormId,
  LegacyVariable,
  LegacyVariableIndex,
  LegacyVariableKind,
  NameCategory,
  NameDeclaration,
  NameGrammar,
  NameValue,
  NameVariable,
  Occurrence,
  RecordLink,
  SetNameVariable,
  Variable,
} from './types';
export { buildVariableIndex } from './variable-index';
