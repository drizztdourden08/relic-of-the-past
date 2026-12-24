/* @layer renderer-components @kind types */
type NameNavOption = { id: string; label: string; count: number };

type NameNavToggle = { id: string; label: string; checked: boolean };

type NameCategoryNavWords = {
  search: string;
  categories: string;
  show: string;
};

type NameCategoryNavProps = {
  query: string;
  options: NameNavOption[];
  active: string;
  toggles: NameNavToggle[];
  words: NameCategoryNavWords;
  onQueryChange: (query: string) => void;
  onPick: (id: string) => void;
  onToggle: (id: string, checked: boolean) => void;
};

type NameNavOptionProps = {
  option: NameNavOption;
  active: boolean;
  onPick: (id: string) => void;
};

type NameNavToggleProps = {
  toggle: NameNavToggle;
  onToggle: (id: string, checked: boolean) => void;
};

export type {
  NameCategoryNavProps, NameCategoryNavWords, NameNavOption, NameNavOptionProps, NameNavToggle, NameNavToggleProps,
};
