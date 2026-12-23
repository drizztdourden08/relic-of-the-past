/* @layer shared-game @kind logic */
import type { LanguageSet } from '../types';
import { buildVariableIndex } from '../variables/variable-index';
import { resolve } from '../variables/resolve';
import { variablesFromNameTables } from '../variables/variables-from-name-tables';
import { serializeTokens } from '../tokens/serialize-tokens';
import { BAKE } from './compile.constants';
import { orderedDialogue } from './ordered-dialogue';

const bakedTexts = (set: LanguageSet): string[] => {
  const vars = buildVariableIndex(set.variables ?? variablesFromNameTables(set.glossary, set.names));
  return orderedDialogue(set).map((entry) => serializeTokens(resolve(entry.tokens, vars, BAKE)));
};

export { bakedTexts };
