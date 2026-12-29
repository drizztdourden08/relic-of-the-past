/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Button, ButtonRow, Callout, Stack } from '@drizztdourden08/tessera/primitives';
import type { LobbyNoteProps } from '../RaceLobby.type';
import { noteOf } from '../behavior/note-of';

const LobbyNote = ({ state, isPlaying, isFull, onAgain }: LobbyNoteProps) => {
  const t = useT();
  const text = useText();
  const note = noteOf(state, { isPlaying, isFull });
  if (note === null) return null;
  return (
    <Stack gap="sm">
      <Callout tone={note.tone}>{text(note.text)}</Callout>
      {note.canRetry && <ButtonRow><Button variant="secondary" onClick={onAgain}>{t('race-lobby:action.again')}</Button></ButtonRow>}
    </Stack>
  );
};

export { LobbyNote };
