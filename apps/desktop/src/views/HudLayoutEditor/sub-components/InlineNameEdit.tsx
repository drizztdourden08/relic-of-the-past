/* @layer renderer-components @kind component */
import { InlineEdit } from '@drizztdourden08/tessera/composites';
import type { InlineNameEditProps } from './InlineNameEdit.type';

const InlineNameEdit = (props: InlineNameEditProps) => {
  const { label, name, taken, pattern, ruleText, takenText, onRename } = props;

  const problemOf = (next: string): string | undefined => {
    if (!pattern.test(next)) return ruleText;
    return next !== name && taken.includes(next) ? takenText : undefined;
  };

  return (
    <InlineEdit
      dense
      size="sm"
      label={label}
      value={name}
      validate={problemOf}
      onCommit={(next) => { if (next !== name) onRename(next); }}
    />
  );
};

export { InlineNameEdit };
