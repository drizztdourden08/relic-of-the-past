/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Field, Stack, Text, TextInput } from '@drizztdourden08/tessera/primitives';
import { RACE_NAME_LENGTH } from '@rotp/run-record';
import { wizardFactsOf } from '@app/randomizer/wizard/wizard-facts-of';
import { play } from '../../../behavior/play';
import type { PlayStepProps } from '../PlayStep.type';
import { RoomForm } from './RoomForm';

const RaceFields = ({ values, update }: PlayStepProps) => {
  const t = useT();
  const { race, name } = values;
  const inRoom = play.inRoom(values);
  const hidesSeed = wizardFactsOf(values).enabled && !inRoom;
  return (
    <Stack gap="md">
      <Field label={t('race:name.label')}>
        <TextInput type="text" maxLength={RACE_NAME_LENGTH} placeholder={name.trim() || t('race:name.placeholder')} value={race.name} onChange={(e) => update({ race: { ...race, name: e.target.value } })} />
      </Field>
      {inRoom && <RoomForm values={values} update={update} />}
      {hidesSeed && <Text variant="caption" tone="faint">{t('race:seed.note')}</Text>}
    </Stack>
  );
};

export { RaceFields };
