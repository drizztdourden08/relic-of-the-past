/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Status } from '@drizztdourden08/tessera/primitives';
import { PLACE_TONES } from '../ChecksTracker.constants';
import type { PlaceCountPillProps } from '../ChecksTracker.type';

const PlaceCountPill = ({ count, className }: PlaceCountPillProps) => {
  const t = useT();
  const { done, total, status } = count;
  return <Status className={className} tone={PLACE_TONES[status]} variant="pill">{t('compounds:tracker.place.count', { done, total })}</Status>;
};

export { PlaceCountPill };
