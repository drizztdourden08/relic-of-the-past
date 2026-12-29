/* @layer renderer-components @kind component */
import { useSettings, useT } from '@drizztdourden08/brock-react';
import { SegmentedControl, Stack } from '@drizztdourden08/tessera/primitives';
import type { RaceCompany as Company, RaceOnlineDraft, RaceRole, RaceVia } from '@app/race-online';
import type { AppSettings } from '@app/settings.type';
import { play } from '../../../behavior/play';
import type { PlayStepProps } from '../PlayStep.type';
import { raceWays } from '../PlayStep.constants';
import { FindRace } from './FindRace';
import { RaceServer } from './RaceServer';
import { RoomServer } from './RoomServer';

const RaceCompany = ({ values, update }: PlayStepProps) => {
  const t = useT();
  const { settings } = useSettings<AppSettings>();
  const { online } = values;
  const change = (patch: Partial<RaceOnlineDraft>): void => update({ online: { ...online, ...patch } });
  const ways = raceWays(settings);
  const goThrough = (via: RaceVia, company: Company): void => update({
    ...(company === 'others' && via === 'archipelago' ? play.formPatch(values, { enabled: true }) : {}),
    online: { ...online, company, via, search: { kind: 'none' } },
  });
  if (ways.length === 0) return null;

  return (
    <Stack gap="md">
      <SegmentedControl<Company>
        label={t('race-lobby:with.label')}
        value={online.company}
        options={[{ value: 'alone', label: t('race-lobby:with.alone') }, { value: 'others', label: t('race-lobby:with.others') }]}
        onChange={(company) => goThrough(ways.some(({ value }) => value === online.via) ? online.via : ways[0]?.value ?? online.via, company)}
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
          <SegmentedControl<RaceVia>
            label={t('race-lobby:via.label')}
            description={t(`race-lobby:via.${online.via}.description`)}
            value={online.via}
            options={ways}
            onChange={(via) => goThrough(via, 'others')}
          />
          {online.via === 'archipelago' ? <RoomServer online={online} onChange={change} /> : <RaceServer online={online} onChange={change} />}
          {online.role === 'guest' && <FindRace values={values} update={update} />}
        </>
      )}
    </Stack>
  );
};

export { RaceCompany };
