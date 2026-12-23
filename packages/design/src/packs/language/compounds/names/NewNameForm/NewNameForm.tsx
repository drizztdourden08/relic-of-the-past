/* @layer renderer-components @kind component */
import { Box, Button, Card, Field, Flex, TextInput } from '@drizztdourden08/tessera/primitives';
import { useNewName } from './behavior/useNewName';
import type { NewNameFormProps } from './NewNameForm.type';
import './NewNameForm.css';

const NewNameForm = (props: NewNameFormProps) => {
  const { words, keyFor, keyProblem, textProblem, onAdd, onCancel } = props;
  const form = useNewName({ keyFor, keyProblem, textProblem, onAdd });

  return (
    <Card>
      <Box className="new-name-form">
        <Field label={words.name} width="full" error={form.textError ?? undefined}>
          <TextInput value={form.text} autoFocus invalid={form.textError !== null} onChange={form.handleText} onEnter={form.add} />
        </Field>
        <Field label={words.key} width="full" hint={words.keyHint} error={form.keyError ?? undefined}>
          <TextInput value={form.key} mono invalid={form.keyError !== null} onChange={form.handleKey} onEnter={form.add} />
        </Field>
        <Flex gap="xs" className="new-name-form__actions">
          <Button variant="primary" onClick={form.add}>{words.add}</Button>
          <Button variant="tertiary" onClick={onCancel}>{words.cancel}</Button>
        </Flex>
      </Box>
    </Card>
  );
};

export { NewNameForm };
