/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Field, Stack, Status, TextInput } from '@drizztdourden08/tessera/primitives';
import { NameGrammarFields } from './sub-components/NameGrammarFields';
import type { ChangeEvent } from 'react';
import type { NameValuesGridProps } from './NameValuesGrid.type';

const NameValuesGrid = (props: NameValuesGridProps) => {
  const {
    base, grammar, facts, menu, baseHint, menuHint, readOnly, words,
    onBaseChange, onGrammarChange, onMenuChange,
  } = props;
  const handleBase = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    onBaseChange(event.currentTarget.value);
  }, [onBaseChange]);
  const handleMenu = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    onMenuChange(event.currentTarget.value.toUpperCase());
  }, [onMenuChange]);
  return (
    <Stack gap="sm">
      <Field
        label={words.name}
        width="full"
        hint={baseHint ? <Status tone={baseHint.tone}>{baseHint.text}</Status> : undefined}
      >
        <TextInput value={base} invalid={baseHint?.tone === 'danger'} disabled={readOnly} onChange={handleBase} />
      </Field>
      <NameGrammarFields
        grammar={grammar}
        facts={facts}
        readOnly={readOnly}
        words={words}
        onGrammarChange={onGrammarChange}
      />
      {menu === null ? null : (
        <Field
          label={words.menu}
          width="full"
          hint={menuHint ? <Status tone={menuHint.tone}>{menuHint.text}</Status> : undefined}
        >
          <TextInput value={menu} mono invalid={menuHint?.tone === 'danger'} disabled={readOnly} onChange={handleMenu} />
        </Field>
      )}
    </Stack>
  );
};

export { NameValuesGrid };
