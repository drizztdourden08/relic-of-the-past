/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Status } from '@drizztdourden08/tessera/primitives';
import type { TrickPillProps } from '../ChecksTracker.type';

const TrickPill = ({ tricks, className }: TrickPillProps) => {
  const t = useT();
  if (tricks === undefined || tricks === '') return null;
  return (
    <Status className={className} tone="warning" variant="pill" title={t('views-randomizer:tracker.trick.title', { tricks })}>
      {t('views-randomizer:tracker.badge.trick')}
    </Status>
  );
};

export { TrickPill };
