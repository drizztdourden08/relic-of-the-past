/* @layer renderer-components @kind component */
import { Button, Callout } from '@drizztdourden08/tessera/primitives';
import type { ModRowNotesProps } from '../ModRow.type';

const ModRowNotes = (props: ModRowNotesProps) => {
  const { notes } = props;
  return notes.map(({ tone, text, action }) => (
    <Callout key={text} tone={tone} action={action === null ? undefined : <Button size="sm" variant="secondary" onClick={action.run}>{action.label}</Button>}>{text}</Callout>
  ));
};

export { ModRowNotes };
