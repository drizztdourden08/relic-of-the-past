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

type ConversionTableWords = {
  use: string;
  line: string;
  text: string;
  becomes: string;
  why: string;
  form: string;
  empty: string;
  sure: string;
  filterLabel: string;
  filters: Record<ConversionFilter, string>;
};

type ConversionFormOption = { value: string; label: string };

type ConversionTableProps = {
  rows: ConversionRow[];
  filter: ConversionFilter;
  forms: ConversionFormOption[];
  words: ConversionTableWords;
  onFilterChange: (filter: ConversionFilter) => void;
  onAccept: (id: string, accepted: boolean) => void;
  onFormChange: (id: string, form: string) => void;
};

type MatchRowProps = Pick<ConversionTableProps, 'forms' | 'words' | 'onAccept' | 'onFormChange'> & {
  row: ConversionRow;
};


export type {
  ConversionFilter, ConversionFormOption, ConversionRow, ConversionTableProps,
  ConversionTableWords, MatchRowProps,
};
