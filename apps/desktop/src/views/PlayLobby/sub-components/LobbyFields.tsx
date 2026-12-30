/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { PasswordInput } from '@drizztdourden08/tessera/composites';
import { Field, Grid, Select, TextInput } from '@drizztdourden08/tessera/primitives';
import { useLanServers } from '@app/hooks/randomizer/lobby-setup';
import { NAME_LENGTH } from '../PlayLobby.constants';
import type { LobbyFieldsProps } from '../PlayLobby.type';

const LobbyFields = ({ draft, onChange }: LobbyFieldsProps) => {
  const t = useT();
  const servers = useLanServers(true).map(({ name, address, port }) => ({ value: `${address}:${port}`, label: `${name} (${address})` }));
  const { way, server, name, code, password } = draft;
  return (
    <Grid columns={2} gap="md">
      <Field label={t('race-lobby:server.label')}>
        <TextInput spellCheck={false} placeholder={t(way === 'open' ? 'play-lobby:server.here' : 'play-lobby:server.example')} value={server} onChange={(e) => onChange({ server: e.target.value })} />
      </Field>
      {servers.length > 0 && (
        <Field label={t('race-lobby:server.found')}>
          <Select value={servers.some(({ value }) => value === server) ? server : ''} options={servers} placeholder={t('race-lobby:server.typed')} onChange={(next) => onChange({ server: next })} />
        </Field>
      )}
      <Field label={t('race-lobby:player.label')}>
        <TextInput maxLength={NAME_LENGTH} placeholder={t('race-lobby:player.placeholder')} value={name} onChange={(e) => onChange({ name: e.target.value })} />
      </Field>
      {way === 'join' ? (
        <Field label={t('race-lobby:code.label')}>
          <TextInput spellCheck={false} value={code} onChange={(e) => onChange({ code: e.target.value })} />
        </Field>
      ) : (
        <Field label={t('race-lobby:password.label')} hint={t('race-lobby:password.note')}>
          <PasswordInput autoComplete="off" value={password} onChange={(next) => onChange({ password: next })} />
        </Field>
      )}
    </Grid>
  );
};

export { LobbyFields };
