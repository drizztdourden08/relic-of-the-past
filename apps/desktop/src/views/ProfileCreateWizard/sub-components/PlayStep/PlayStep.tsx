/* @layer renderer-components @kind component */
import { useShowFlagsStore, useT } from '@drizztdourden08/brock-react';
import { Callout, Field, SegmentedControl, Stack, TextInput } from '@drizztdourden08/tessera/primitives';
import { wizardFactsOf } from '@app/randomizer/wizard/wizard-facts-of';
import { play } from '../../behavior/play';
import { playOptions } from './PlayStep.constants';
import { PlayedItems } from './sub-components/PlayedItems';
import { RaceCompany } from './sub-components/RaceCompany';
import { RaceFields } from './sub-components/RaceFields';
import type { PlayKind, PlayStepProps } from './PlayStep.type';

const PlayStep = ({ values, update }: PlayStepProps) => {
  const t = useT();
  const experimental = useShowFlagsStore((s) => s.flags.experimental === true);
  const { race } = values;
  const { enabled, seed } = wizardFactsOf(values);
  const kind = play.kindOf(values);
  const isRace = kind === 'race';
  const needsExperimental = !experimental && (kind === 'archipelia' || kind === 'online');
  const isGuest = play.roleOf(values) === 'guest';

  const handleKind = (next: PlayKind): void => {
    const online = next === 'online' || next === 'archipelia';
    update({
      race: { ...race, on: next === 'race' },
      ...play.formPatch(values, { mode: online ? next : 'local', enabled: next !== 'normal' }),
    });
  };

  return (
    <Stack gap="md">
      <SegmentedControl label={t('race:wizard.step.play')} description={t(`race:play.${kind}.description`)} value={kind} options={playOptions(t, experimental)} onChange={handleKind} />
      {needsExperimental && <Callout tone="info">{t('race:play.needs-experimental')}</Callout>}
      {isRace && <RaceCompany values={values} update={update} />}
      {play.choosesItems(values) && <PlayedItems values={values} update={update} />}
      {enabled && !isRace && (
        <Field label={t('randomizer:wizard.seedLabel')}>
          <TextInput type="text" placeholder={t('randomizer:wizard.seedPlaceholder')} value={seed} onChange={(e) => update(play.formPatch(values, { seed: e.target.value }))} />
        </Field>
      )}
      {isRace && !isGuest && <RaceFields values={values} update={update} />}
    </Stack>
  );
};

export { PlayStep };
