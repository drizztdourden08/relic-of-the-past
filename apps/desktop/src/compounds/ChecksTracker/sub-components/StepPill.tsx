/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Status } from '@drizztdourden08/tessera/primitives';
import type { StepPillProps } from '../ChecksTracker.type';

const StepPill = ({ steps, className }: StepPillProps) => {
  const t = useT();
  if (steps === undefined || steps === '') return null;
  return (
    <Status className={className} tone="info" variant="pill" title={t('views-randomizer:tracker.step.title', { steps })}>
      {t('views-randomizer:tracker.badge.step')}
    </Status>
  );
};

export { StepPill };
