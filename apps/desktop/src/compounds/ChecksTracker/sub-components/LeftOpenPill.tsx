/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Status } from '@drizztdourden08/tessera/primitives';
import type { LeftOpenPillProps } from '../ChecksTracker.type';

const LeftOpenPill = ({ className }: LeftOpenPillProps) => {
  const t = useT();
  return (
    <Status className={className} tone="info" variant="pill" title={t('views-randomizer:tracker.left-open.title')}>
      {t('views-randomizer:tracker.badge.left-open')}
    </Status>
  );
};

export { LeftOpenPill };
