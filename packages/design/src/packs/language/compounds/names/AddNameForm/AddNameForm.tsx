/* @layer renderer-components @kind component */
import { Box, Button, Card, Field, Flex, TextInput } from '@drizztdourden08/tessera/primitives';
import { useAddName } from './behavior/useAddName';
import type { AddNameFormProps } from './AddNameForm.type';
import './AddNameForm.css';

const AddNameForm = (props: AddNameFormProps) => {
  const { words, keyFor, keyProblem, textProblem, onAdd, onCancel } = props;
  const form = useAddName({ keyFor, keyProblem, textProblem, onAdd });

  return (
    <Card>
      <Box className="add-name-form">
        <Field label={words.name} width="full" error={form.textError ?? undefined}>
          <TextInput value={form.text} autoFocus invalid={form.textError !== null} onChange={form.handleText} onEnter={form.add} />
        </Field>
        <Field label={words.key} width="full" hint={words.keyHint} error={form.keyError ?? undefined}>
          <TextInput value={form.key} mono invalid={form.keyError !== null} onChange={form.handleKey} onEnter={form.add} />
        </Field>
        <Flex gap="xs" className="add-name-form__actions">
          <Button variant="primary" onClick={form.add}>{words.add}</Button>
          <Button variant="tertiary" onClick={onCancel}>{words.cancel}</Button>
        </Flex>
      </Box>
    </Card>
  );
};

export { AddNameForm };
