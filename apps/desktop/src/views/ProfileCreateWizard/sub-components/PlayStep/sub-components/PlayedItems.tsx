/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { wizardFactsOf } from '@app/randomizer/wizard/wizard-facts-of';
import { play } from '../../../behavior/play';
import { itemOptions } from '../PlayStep.constants';
import type { PlayItems, PlayStepProps } from '../PlayStep.type';

const PlayedItems = ({ values, update }: PlayStepProps) => {
  const t = useT();
  const { enabled } = wizardFactsOf(values);
  return (
    <SegmentedControl<PlayItems>
      label={t('race:items.label')}
      value={enabled ? 'randomizer' : 'original'}
      options={itemOptions(t)}
      onChange={(items) => update(play.formPatch(values, { enabled: items === 'randomizer' }))}
    />
  );
};

export { PlayedItems };
