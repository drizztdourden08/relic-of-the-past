/* @layer renderer-components @kind types */
type NewNameFormWords = {
  name: string;
  key: string;
  keyHint: string;
  add: string;
  cancel: string;
};

type NewNameParams = {
  keyFor: (text: string) => string;
  keyProblem: (key: string) => string | null;
  textProblem: (text: string) => string | null;
  onAdd: (key: string, text: string) => void;
};

type NewNameFormProps = NewNameParams & {
  words: NewNameFormWords;
  onCancel: () => void;
};

export type { NewNameFormProps, NewNameFormWords, NewNameParams };
