/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Field, Grid, SegmentedControl, Stack, TextInput } from '@drizztdourden08/tessera/primitives';
import { slotNameError } from '@drizztdourden08/brock-randomizer/archipelago';
import { BASE_CLASS, LOCATION_OPTIONS, STREAMER_CLASS } from './LobbySetup.constants';
import type { LobbySetupProps } from './LobbySetup.type';
import { ConnectionSection } from './sub-components/ConnectionSection';
import { LobbyLine } from './sub-components/LobbyLine';
import { SeatField } from './sub-components/SeatField';
import './LobbySetup.css';

const LobbySetup = (props: LobbySetupProps) => {
  const t = useT();
  const text = useText();
  const { value, onChange, lobbies, lobby, access, disabled = false, streamer = false } = props;
  const nameError = slotNameError(value.slotName);

  return (
    <Stack gap="md" className={streamer ? STREAMER_CLASS : BASE_CLASS}>
      <SegmentedControl
        label={t('compounds:lobby-setup.lobby-on')} value={value.location}
        options={LOCATION_OPTIONS.map((option) => ({ value: option.value, label: text(option.label) }))} disabled={disabled}
        onChange={(location) => onChange({ location, joinToken: null, lobbyServer: null })}
      />
      <ConnectionSection
        value={value} onChange={onChange} lobbies={lobbies} lobby={lobby} access={access} disabled={disabled} streamer={streamer}
      />
      <LobbyLine state={lobby} streamer={streamer} />
      <Grid columns={2} gap="md">
        {lobby.kind === 'ok' && lobby.seats.length > 0 && (
          <SeatField seats={lobby.seats} picked={value.seat} onPick={(seat) => onChange({ seat })} disabled={disabled} streamer={streamer} />
        )}
        <Field label={t('compounds:lobby-setup.name')} error={nameError === null ? undefined : text(nameError)}>
          <TextInput
            type={streamer ? 'password' : 'text'} value={value.slotName} spellCheck={false} placeholder={t('compounds:lobby-setup.name-placeholder')} disabled={disabled}
            onChange={(e) => onChange({ slotName: e.target.value })}
          />
        </Field>
      </Grid>
    </Stack>
  );
};

export { LobbySetup };
