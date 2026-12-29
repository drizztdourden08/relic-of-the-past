/* @layer renderer-components @kind component */
import { useShowFlagsStore, useT } from '@drizztdourden08/brock-react';
import { Field, SegmentedControl, Stack, Text, TextInput } from '@drizztdourden08/tessera/primitives';
import { RACE_NAME_LENGTH } from '@rotp/run-record';
import { wizardFactsOf } from '@app/randomizer/wizard/wizard-facts-of';
import { play } from '../../behavior/play';
import { itemOptions, playOptions } from './PlayStep.constants';
import { RaceCompany } from './sub-components/RaceCompany';
import { RoomForm } from './sub-components/RoomForm';
import type { PlayItems, PlayKind, PlayStepProps } from './PlayStep.type';

const PlayStep = ({ values, update }: PlayStepProps) => {
  const t = useT();
  const experimental = useShowFlagsStore((s) => s.flags.experimental === true);
  const { race } = values;
  const { enabled, seed } = wizardFactsOf(values);
  const kind = play.kindOf(values);
  const isOnline = kind === 'online' || kind === 'archipelia';
  const role = play.roleOf(values);
  const inRoom = play.inRoom(values);

  const handleKind = (next: PlayKind): void => {
    const online = next === 'online' || next === 'archipelia';
    update({
      race: { ...race, on: next === 'race' },
      ...play.formPatch(values, { mode: online ? next : 'local', enabled: next !== 'normal' }),
    });
  };
  const handleItems = (items: PlayItems): void => update(play.formPatch(values, { enabled: items === 'randomizer' }));

  return (
    <Stack gap="md">
      <SegmentedControl label={t('race:wizard.step.play')} description={t(`race:play.${kind}.description`)} value={kind} options={playOptions(t, experimental)} onChange={handleKind} />
      {kind === 'race' && <RaceCompany values={values} update={update} />}
      {!isOnline && role !== 'guest' && !inRoom && (
        <SegmentedControl label={t('race:items.label')} value={enabled ? 'randomizer' : 'original'} options={itemOptions(t)} onChange={handleItems} />
      )}
      {enabled && kind !== 'race' && (
        <Field label={t('randomizer:wizard.seedLabel')}>
          <TextInput type="text" placeholder={t('randomizer:wizard.seedPlaceholder')} value={seed} onChange={(e) => update(play.formPatch(values, { seed: e.target.value }))} />
        </Field>
      )}
      {kind === 'race' && role !== 'guest' && (
        <Field label={t('race:name.label')}>
          <TextInput type="text" maxLength={RACE_NAME_LENGTH} placeholder={values.name.trim() || t('race:name.placeholder')} value={race.name} onChange={(e) => update({ race: { ...race, name: e.target.value } })} />
        </Field>
      )}
      {role === 'host' && inRoom && <RoomForm values={values} update={update} />}
      {kind === 'race' && enabled && role !== 'guest' && !inRoom && <Text variant="caption" tone="faint">{t('race:seed.note')}</Text>}
    </Stack>
  );
};

export { PlayStep };
