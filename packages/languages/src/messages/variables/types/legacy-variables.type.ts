/* @layer shared-game @kind types */
type LegacyVariableKind = 'engine' | 'term' | 'menu-name';

type LegacyVariable = {
  key: string;
  kind: LegacyVariableKind;
  label: string;
  value: string | null;
  locked: boolean;
  maxGlyphs: number;
  note?: string;
};

type LegacyVariableIndex = Map<string, LegacyVariable>;

export type { LegacyVariable, LegacyVariableIndex, LegacyVariableKind };
