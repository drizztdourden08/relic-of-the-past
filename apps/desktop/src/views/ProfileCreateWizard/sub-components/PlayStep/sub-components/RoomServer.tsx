/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { PasswordInput } from '@drizztdourden08/tessera/composites';
import { Field, Grid, Stack, TextInput } from '@drizztdourden08/tessera/primitives';
import { SLOT_NAME_LENGTH } from '../PlayStep.constants';
import type { RaceServerProps } from '../PlayStep.type';

const RoomServer = ({ online: { server, password, playerName, role }, onChange }: RaceServerProps) => {
  const t = useT();
  return (
    <Stack gap="md">
      <Field label={t('race-lobby:room.address')} hint={role === 'host' ? t('race-lobby:room.address-later') : undefined}>
        <TextInput type="text" spellCheck={false} placeholder={t('race-lobby:server.placeholder')} value={server} onChange={(e) => onChange({ server: e.target.value, search: { kind: 'none' } })} />
      </Field>
      <Grid columns={2} gap="md">
        <Field label={t('race-lobby:room.slot')}>
          <TextInput type="text" maxLength={SLOT_NAME_LENGTH} placeholder={t('race-lobby:player.placeholder')} value={playerName} onChange={(e) => onChange({ playerName: e.target.value, search: { kind: 'none' } })} />
        </Field>
        <Field label={t('race-lobby:room.password')}>
          <PasswordInput autoComplete="off" value={password} onChange={(next) => onChange({ password: next })} />
        </Field>
      </Grid>
    </Stack>
  );
};

export { RoomServer };
