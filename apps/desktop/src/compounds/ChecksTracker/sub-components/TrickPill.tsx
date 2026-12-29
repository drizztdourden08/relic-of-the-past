/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Status } from '@drizztdourden08/tessera/primitives';
import { trickNamesLine } from '@rotp/randomizer';
import type { TrickPillProps } from '../ChecksTracker.type';

const TrickPill = ({ tricks, className }: TrickPillProps) => {
  const t = useT();
  if (tricks === undefined || tricks.length === 0) return null;
  const names = trickNamesLine(tricks);
  return (
    <Status className={className} tone="warning" variant="pill" title={t('views-randomizer:tracker.trick.title', { tricks: names })}>
      {names}
    </Status>
  );
};

export { TrickPill };
