/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useOnlineConnection } from '@drizztdourden08/brock-randomizer/renderer';
import { useT } from '@drizztdourden08/brock-react';
import { Button, Field, Flex, TextInput } from '@drizztdourden08/tessera/primitives';

const RoomAddress = () => {
  const t = useT();
  const { connection, patch } = useOnlineConnection();
  const [address, setAddress] = useState(connection.serverUrl ?? '');
  return (
    <Flex gap="md" align="center">
      <Field label={t('race-lobby:room.address')} hint={t('race-lobby:room.on-play')}>
        <TextInput type="text" spellCheck={false} placeholder={t('race-lobby:server.placeholder')} value={address} onChange={(e) => setAddress(e.target.value)} />
      </Field>
      <Button variant="secondary" disabled={address.trim() === ''} onClick={() => { void patch({ serverUrl: address.trim() }); }}>{t('race-lobby:room.connect')}</Button>
    </Flex>
  );
};

export { RoomAddress };
