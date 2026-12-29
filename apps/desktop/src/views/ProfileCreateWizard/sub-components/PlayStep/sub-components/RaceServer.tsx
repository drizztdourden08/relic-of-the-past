/* @layer renderer-components @kind component */
import { useProfilesStore, useT } from '@drizztdourden08/brock-react';
import { PasswordInput } from '@drizztdourden08/tessera/composites';
import { Field, Grid, Select, Stack, TextInput } from '@drizztdourden08/tessera/primitives';
import { useLanServers } from '@app/hooks/randomizer/lobby-setup';
import { usedServers } from '@app/race-online';
import { SLOT_NAME_LENGTH } from '../PlayStep.constants';
import type { RaceServerProps } from '../PlayStep.type';

const RaceServer = ({ online, onChange }: RaceServerProps) => {
  const t = useT();
  const used = useProfilesStore((s) => s.profiles);
  const found = useLanServers(true).map(({ name, address, port }) => ({ value: `${address}:${port}`, label: `${name} (${address})` }));
  const known = usedServers(used).filter((server) => !found.some(({ value }) => value === server)).map((server) => ({ value: server, label: server }));
  const options = [...found, ...known];
  const { server, password, playerName, role, via } = online;
  const inRoom = via === 'archipelago';
  const isLater = inRoom && role === 'host';

  return (
    <Stack gap="md">
      <Grid columns={2} gap="md">
        <Field label={inRoom ? t('race-lobby:room.address') : `${t('race-lobby:server.label')}: ${t('race-lobby:server.address')}`} hint={isLater ? t('race-lobby:room.address-later') : undefined}>
          <TextInput type="text" spellCheck={false} placeholder={t('race-lobby:server.placeholder')} value={server} onChange={(e) => onChange({ server: e.target.value, search: { kind: 'none' } })} />
        </Field>
        {!inRoom && options.length > 0 && (
          <Field label={t('race-lobby:server.found')}>
            <Select value={options.some(({ value }) => value === server) ? server : ''} options={options} placeholder={t('race-lobby:server.typed')} onChange={(value) => onChange({ server: value, search: { kind: 'none' } })} />
          </Field>
        )}
      </Grid>
      <Grid columns={2} gap="md">
        <Field label={t(inRoom ? 'race-lobby:room.slot' : 'race-lobby:player.label')}>
          <TextInput type="text" maxLength={inRoom ? SLOT_NAME_LENGTH : 32} placeholder={t('race-lobby:player.placeholder')} value={playerName} onChange={(e) => onChange({ playerName: e.target.value, ...(inRoom ? { search: { kind: 'none' } } : {}) })} />
        </Field>
        {(role === 'host' || inRoom) && (
          <Field label={t(inRoom ? 'race-lobby:room.password' : 'race-lobby:password.label')} hint={inRoom ? undefined : t('race-lobby:password.note')}>
            <PasswordInput autoComplete="off" value={password} onChange={(next) => onChange({ password: next })} />
          </Field>
        )}
      </Grid>
    </Stack>
  );
};

export { RaceServer };
