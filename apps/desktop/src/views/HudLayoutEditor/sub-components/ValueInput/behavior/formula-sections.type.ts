/* @layer renderer-components @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { StarterRole } from '@app/hud-layout-editing/formula-starters';

interface FormulaMenuRow {
  name: string;
  note: string;
  reading?: number;
  isUnavailable?: boolean;
  snippet: string;
  select?: string;
}

interface FormulaMenuSection {
  title: string;
  rows: readonly FormulaMenuRow[];
}

interface FormulaSectionsParams {
  role: StarterRole;
  insideRepeat: boolean;
  extraNames?: readonly string[];
  scope: Readonly<Record<string, number>>;
  query: string;
  text: (text: Text) => string;
}

export type { FormulaMenuRow, FormulaMenuSection, FormulaSectionsParams };
