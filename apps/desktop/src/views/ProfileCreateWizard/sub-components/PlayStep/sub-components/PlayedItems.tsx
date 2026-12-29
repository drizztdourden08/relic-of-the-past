/* @layer renderer-components @kind component */
import { useSettings, useT } from '@drizztdourden08/brock-react';
import { SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { wizardFactsOf } from '@app/randomizer/wizard/wizard-facts-of';
import type { AppSettings } from '@app/settings.type';
import { itemsPatch } from '../../../behavior/items-patch';
import { play } from '../../../behavior/play';
import { itemOptions, raceWays } from '../PlayStep.constants';
import type { PlayItems, PlayStepProps } from '../PlayStep.type';

const PlayedItems = ({ values, update }: PlayStepProps) => {
  const t = useT();
  const { settings } = useSettings<AppSettings>();
  const { online: { form } } = values;
  const isHosted = play.inHostedRoom(values);
  const withRooms = play.roleOf(values) === 'host' && raceWays(settings).length > 1;
  const drawn = wizardFactsOf(values).enabled ? 'randomizer' : 'original';
  return (
    <SegmentedControl<PlayItems>
      label={t('race:items.label')}
      description={isHosted ? t(`race-lobby:hosted.${form}`) : undefined}
      value={isHosted ? form : drawn}
      options={itemOptions(t, withRooms)}
      onChange={(items) => update(itemsPatch(values, items))}
    />
  );
};

export { PlayedItems };
