/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Status } from '@drizztdourden08/tessera/primitives';
import type { NowPillProps } from '../ChecksTracker.type';

const NowPill = ({ now, status, className }: NowPillProps) => {
  const t = useT();
  if (now === undefined || (!now && status !== 'completed')) return null;
  return (
    <Status className={className} tone={now ? 'success' : 'neutral'} variant="pill">
      {now ? t('views-randomizer:tracker.badge.now') : t('views-randomizer:tracker.badge.not-now')}
    </Status>
  );
};

export { NowPill };
