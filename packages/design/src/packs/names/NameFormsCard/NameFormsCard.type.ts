/* @layer renderer-components @kind types */
type NameFormRow = {
  id: string;
  label: string;
  derived: string;
  override: string | null;
  problem?: string;
};

type NameFormsCardWords = {
  title: string;
  hint: string;
  derived: string;
  overridden: string;
};

type NameFormsCardProps = {
  forms: NameFormRow[];
  readOnly: boolean;
  words: NameFormsCardWords;
  onOverride: (id: string, text: string) => void;
};

type NameFormFieldProps = {
  form: NameFormRow;
  readOnly: boolean;
  words: NameFormsCardWords;
  onOverride: (id: string, text: string) => void;
};

export type { NameFormFieldProps, NameFormRow, NameFormsCardProps, NameFormsCardWords };
