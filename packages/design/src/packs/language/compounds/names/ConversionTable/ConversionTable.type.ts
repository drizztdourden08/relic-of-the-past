/* @layer renderer-components @kind types */

type ConversionFilter = 'all' | 'sure' | 'check';

type ConversionRow = {
  id: string;
  line: string;
  before: string;
  found: string;
  after: string;
  becomes: string;
  reason: string | null;
  form: string;
  sure: boolean;
  accepted: boolean;
};

type ConversionGroup = { key: string; title: string; rows: ConversionRow[] };

type ConversionTableWords = {
  list: string;
  use: string;
  form: string;
  empty: string;
  sure: string;
  filterLabel: string;
  filters: Record<ConversionFilter, string>;
  ticked: (ticked: number, total: number) => string;
  toCheck: (count: number) => string;
  useAll: (title: string) => string;
};

type ConversionFormOption = { value: string; label: string };

type ConversionTableProps = {
  groups: ConversionGroup[];
  filter: ConversionFilter;
  forms: ConversionFormOption[];
  words: ConversionTableWords;
  onFilterChange: (filter: ConversionFilter) => void;
  onAccept: (ids: readonly string[], accepted: boolean) => void;
  onFormChange: (id: string, form: string) => void;
};

type MatchRowProps = Pick<ConversionTableProps, 'forms' | 'words' | 'onAccept' | 'onFormChange'> & {
  row: ConversionRow;
};

type GroupHeadingProps = Pick<ConversionTableProps, 'words' | 'onAccept'> & {
  group: ConversionGroup;
  open: boolean;
  onToggle: (key: string) => void;
};

type ConversionItem =
  | { kind: 'heading'; id: string; group: ConversionGroup; open: boolean }
  | { kind: 'row'; id: string; row: ConversionRow };

export type {
  ConversionFilter, ConversionFormOption, ConversionGroup, ConversionItem, ConversionRow, ConversionTableProps,
  ConversionTableWords, GroupHeadingProps, MatchRowProps,
};
