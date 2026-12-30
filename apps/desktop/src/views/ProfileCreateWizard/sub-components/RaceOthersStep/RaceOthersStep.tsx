/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { SegmentedControl, Stack, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import { COUNTDOWNS_MS, DOORS, PLACE_CHOICES, SERVED_DOORS } from '@rotp/race-lobby';
import type { LobbyChoices, LobbyDoor } from '@rotp/race-lobby';
import { play } from '../../behavior/play';
import type { PlayStepProps } from '../PlayStep/PlayStep.type';
import { BUILD_RULES, VISIBILITIES } from './RaceOthersStep.constants';

const RaceOthersStep = ({ values, update }: PlayStepProps) => {
  const t = useT();
  const { online } = values;
  const { choices } = online;
  const change = (patch: Partial<LobbyChoices>): void => update({ online: { ...online, choices: { ...choices, ...patch } } });

  return (
    <Stack gap="md">
      <SegmentedControl<LobbyDoor>
        label={t('race-lobby:door.label')}
        value={choices.door}
        options={DOORS.map((door) => ({ value: door, label: t(`race-lobby:door.${door}`), disabled: SERVED_DOORS.has(door) ? false : t('race-lobby:door.later') }))}
        onChange={(door) => change({ door })}
      />
      <SegmentedControl
        label={t('race-lobby:places.label')}
        value={String(choices.places)}
        options={PLACE_CHOICES.map((places) => ({ value: String(places), label: places === null ? t('race-lobby:places.any') : String(places) }))}
        onChange={(places) => change({ places: places === 'null' ? null : Number(places) })}
      />
      <SegmentedControl<LobbyChoices['visibility']>
        label={t('race-lobby:visibility.label')}
        description={choices.visibility === 'all' ? undefined : t('race-lobby:visibility.hidden-note')}
        value={choices.visibility}
        options={VISIBILITIES.map((value) => ({ value, label: t(`race-lobby:visibility.${value}`) }))}
        onChange={(visibility) => change({ visibility })}
      />
      <SegmentedControl
        label={t('race-lobby:countdown.label')}
        value={String(choices.countdownMs)}
        options={COUNTDOWNS_MS.map((ms) => ({ value: String(ms), label: t('race-lobby:countdown.seconds', { seconds: ms / 1000 }) }))}
        onChange={(ms) => change({ countdownMs: Number(ms) })}
      />
      <SegmentedControl<LobbyChoices['builds']>
        label={t('race-lobby:builds.label')}
        value={choices.builds}
        options={BUILD_RULES.map((value) => ({ value, label: t(`race-lobby:builds.${value}`) }))}
        onChange={(builds) => change({ builds })}
      />
      {!play.inHostedRoom(values) && <Toggle label={t('race-lobby:late.label')} description={t('race-lobby:late.description')} checked={choices.late} onChange={(late) => change({ late })} />}
      <Text variant="caption" tone="faint">{t('race-lobby:pause.note')}</Text>
    </Stack>
  );
};

export { RaceOthersStep };
