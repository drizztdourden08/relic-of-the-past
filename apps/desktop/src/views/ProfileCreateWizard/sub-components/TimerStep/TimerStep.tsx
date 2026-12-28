/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Field, Select, Stack, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import { penaltyOptions } from './TimerStep.constants';
import type { TimerStepProps } from './TimerStep.type';

const TimerStep = ({ values, update }: TimerStepProps) => {
  const t = useT();
  const off = !values.runTimer;

  return (
    <Stack gap="md">
      <Toggle
        checked={values.runTimer}
        onChange={(runTimer) => update({ runTimer })}
        label={t('wizards:profile.timer.use.label')}
        description={t('wizards:profile.timer.use.description')}
      />
      <Toggle
        checked={values.runSaveStates}
        onChange={(runSaveStates) => update({ runSaveStates })}
        label={t('wizards:profile.timer.states.label')}
        description={t('wizards:profile.timer.states.description')}
        disabled={off}
      />
      <Field label={t('wizards:profile.timer.penalty.label')} hint={t('wizards:profile.timer.penalty.description')}>
        <Select
          value={String(values.runLoadPenalty)}
          onChange={(choice) => update({ runLoadPenalty: Number(choice) })}
          options={penaltyOptions(t)}
          disabled={off || !values.runSaveStates}
        />
      </Field>
      <Toggle
        checked={values.runTurbo}
        onChange={(runTurbo) => update({ runTurbo })}
        label={t('wizards:profile.timer.turbo.label')}
        description={t('wizards:profile.timer.turbo.description')}
        disabled={off}
      />
      <Toggle
        checked={values.runCheats}
        onChange={(runCheats) => update({ runCheats })}
        label={t('wizards:profile.timer.cheats.label')}
        description={t('wizards:profile.timer.cheats.description')}
        disabled={off}
      />
      <Text variant="caption" tone="faint">{t('wizards:profile.timer.counted')}</Text>
    </Stack>
  );
};

export { TimerStep };
