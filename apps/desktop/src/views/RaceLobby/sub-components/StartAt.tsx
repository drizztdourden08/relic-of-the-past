/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, Field, Flex, TextInput } from '@drizztdourden08/tessera/primitives';
import type { StartAtProps } from '../RaceLobby.type';
import { msUntilTime } from '../behavior/ms-until-time';

const StartAt = ({ onStart }: StartAtProps) => {
  const t = useT();
  const [time, setTime] = useState('');
  const handleStart = (): void => {
    const wait = msUntilTime(time, Date.now());
    if (wait !== null) onStart(wait);
  };
  return (
    <Flex gap="sm" align="end" justify="end">
      <Field label={t('race-lobby:start-at.label')}>
        <TextInput type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </Field>
      <Button variant="secondary" disabled={time === ''} onClick={handleStart}>{t('race-lobby:start-at.button')}</Button>
    </Flex>
  );
};

export { StartAt };
