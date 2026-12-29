/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Field, SegmentedControl, Stack, TextInput } from '@drizztdourden08/tessera/primitives';
import type { RaceRoomForm } from '@rotp/randomizer';
import { formOptions } from '../PlayStep.constants';
import type { PlayStepProps } from '../PlayStep.type';

const RoomForm = ({ values: { online }, update }: PlayStepProps) => {
  const t = useT();
  const { form, players } = online;
  return (
    <Stack gap="md">
      <SegmentedControl<RaceRoomForm>
        label={t('race:items.label')}
        description={t(`race-lobby:room.files-${form}`)}
        value={form}
        options={formOptions(t)}
        onChange={(next) => update({ online: { ...online, form: next } })}
      />
      {form === 'shared' && (
        <Field label={t('race-lobby:room.others')} hint={t('race-lobby:room.others-note')}>
          <TextInput type="text" spellCheck={false} placeholder="Leo, Noa" value={players} onChange={(e) => update({ online: { ...online, players: e.target.value } })} />
        </Field>
      )}
    </Stack>
  );
};

export { RoomForm };
