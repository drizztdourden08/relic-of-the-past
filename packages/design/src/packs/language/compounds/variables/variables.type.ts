/* @layer renderer-components @kind types */
import type { GlossaryTerm, LegacyVariable as Variable, LegacyVariableKind as VariableKind } from '@rotp/languages';

type VariableFilter = 'all' | VariableKind;

type VariableRowProps = {
  variable: Variable;
  used: number;
  onChangeValue?: (variable: Variable, value: string) => void;
  onRemove?: (key: string) => void;
};

type VariableValueProps = {
  variable: Variable;
  onChangeValue?: (variable: Variable, value: string) => void;
};

type AddTermFormProps = {
  onAddTerm: (term: GlossaryTerm) => void;
};

type VariablesTableProps = {
  variables: Variable[];
  rows: Variable[];
  used: Record<string, number>;
  filter: VariableFilter;
  query: string;
  onFilterChange: (filter: VariableFilter) => void;
  onQueryChange: (query: string) => void;
  onChangeValue?: (variable: Variable, value: string) => void;
  onAddTerm?: (term: GlossaryTerm) => void;
  onRemoveTerm?: (key: string) => void;
  onFindHardcoded?: () => void;
};

export type { AddTermFormProps, VariableFilter, VariableRowProps, VariableValueProps, VariablesTableProps };
