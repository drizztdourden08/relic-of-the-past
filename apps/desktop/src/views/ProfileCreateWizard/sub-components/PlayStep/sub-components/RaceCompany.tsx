/* @layer renderer-components @kind component */
import { useSettings, useT } from '@drizztdourden08/brock-react';
import { SegmentedControl, Stack } from '@drizztdourden08/tessera/primitives';
import type { RaceCompany as Company, RaceOnlineDraft, RaceRole } from '@app/race-online';
import type { AppSettings } from '@app/settings.type';
import type { PlayStepProps } from '../PlayStep.type';
import { FindRace } from './FindRace';
import { RaceServer } from './RaceServer';

const RaceCompany = ({ values, update }: PlayStepProps) => {
  const t = useT();
  const { settings } = useSettings<AppSettings>();
  const { online } = values;
  const change = (patch: Partial<RaceOnlineDraft>): void => update({ online: { ...online, ...patch } });
  if (!settings.developerToolsEnabled) return null;

  return (
    <Stack gap="md">
      <SegmentedControl<Company>
        label={t('race-lobby:with.label')}
        value={online.company}
        options={[{ value: 'alone', label: t('race-lobby:with.alone') }, { value: 'others', label: t('race-lobby:with.others') }]}
        onChange={(company) => change({ company })}
      />
      {online.company === 'others' && (
        <>
          <SegmentedControl<RaceRole>
            label={t('race-lobby:role.label')}
            description={t(`race-lobby:role.${online.role}.description`)}
            value={online.role}
            options={[{ value: 'host', label: t('race-lobby:role.host') }, { value: 'guest', label: t('race-lobby:role.guest') }]}
            onChange={(role) => change({ role, search: { kind: 'none' } })}
          />
          <RaceServer online={online} onChange={change} />
          {online.role === 'guest' && <FindRace values={values} update={update} />}
        </>
      )}
    </Stack>
  );
};

export { RaceCompany };
