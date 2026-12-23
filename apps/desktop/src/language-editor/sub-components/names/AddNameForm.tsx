/* @layer renderer-components @kind component */
import { useCallback, useState } from 'react';
import { Box, Button, Field, TextInput } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { ChangeEvent } from 'react';
import type { AddNameFormProps } from './names-pane.type';

const AddNameForm = (props: AddNameFormProps) => {
  const { keyState, onCreate, onCancel } = props;
  const t = useT();
  const [key, setKey] = useState('');
  const [text, setText] = useState('');
  const state = keyState(key);
  const keyError = key.length > 0 && state === 'taken' ? t('language-editor:names.new-taken') : undefined;

  const handleKey = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setKey(event.currentTarget.value.toLowerCase());
  }, []);
  const handleText = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setText(event.currentTarget.value);
  }, []);
  const handleAdd = useCallback(() => onCreate(key, text), [onCreate, key, text]);

  return (
    <Box className="new-name">
      <Field label={t('language-editor:names.new-key')} hint={t('language-editor:names.new-key-hint')} error={keyError}>
        <TextInput value={key} mono invalid={keyError !== undefined} autoFocus onChange={handleKey} />
      </Field>
      <Field label={t('language-editor:names.new-value')}>
        <TextInput value={text} onChange={handleText} />
      </Field>
      <Button variant="primary" disabled={state !== 'ok' || text.trim().length === 0} onClick={handleAdd}>
        {t('language-editor:names.new-add')}
      </Button>
      <Button variant="tertiary" onClick={onCancel}>{t('language-editor:names.new-cancel')}</Button>
    </Box>
  );
};

export { AddNameForm };
