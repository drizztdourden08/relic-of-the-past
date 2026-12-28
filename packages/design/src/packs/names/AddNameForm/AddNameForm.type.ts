/* @layer renderer-components @kind types */
type AddNameFormWords = {
  name: string;
  key: string;
  keyHint: string;
  add: string;
  cancel: string;
};

type AddNameParams = {
  keyFor: (text: string) => string;
  keyProblem: (key: string) => string | null;
  textProblem: (text: string) => string | null;
  onAdd: (key: string, text: string) => void;
};

type AddNameFormProps = AddNameParams & {
  words: AddNameFormWords;
  onCancel: () => void;
};

export type { AddNameFormProps, AddNameFormWords, AddNameParams };
