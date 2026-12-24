/* @layer renderer-components @kind types */
interface InlineNameEditProps {
  label: string;
  name: string;
  taken: readonly string[];
  pattern: RegExp;
  ruleText: string;
  takenText: string;
  onRename: (next: string) => void;
}

export type { InlineNameEditProps };
