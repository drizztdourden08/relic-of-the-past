/* @layer renderer-components @kind logic */
import { valueText, withoutBreakCodes } from '@rotp/languages';
import type { LegacyVariable } from '@rotp/languages';
import type { SetNames } from './set-names.type';
import { BASE_SHAPE } from './with-name-variables.constants';

const nameRows = (names: SetNames): LegacyVariable[] => {
  const rows: LegacyVariable[] = [];
  for (const entry of names.index.values()) {
    const top = entry.layers[0]?.value;
    if (!top) continue;
    const value = withoutBreakCodes(valueText(top, BASE_SHAPE, names.rules));
    rows.push({
      key: entry.declaration.key,
      kind: 'term',
      label: entry.declaration.label,
      value,
      locked: false,
      maxGlyphs: value.length,
    });
  }
  return rows;
};

const withNameVariables = (variables: LegacyVariable[], names: SetNames): LegacyVariable[] => {
  const rows = nameRows(names);
  const named = new Set(rows.map((row) => row.key));
  return [...variables.filter((variable) => !named.has(variable.key)), ...rows];
};

export { withNameVariables };
