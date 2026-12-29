/* @layer renderer-components @kind component */
import { useProfilesStore, useT } from '@drizztdourden08/brock-react';
import { EmptyState } from '@drizztdourden08/tessera/primitives';
import { SpoilerPanel } from '../SpoilerPanel';

const SpoilerSlot = () => {
  const t = useT();
  const isRace = useProfilesStore((s) => s.active?.race !== undefined);
  return isRace ? <EmptyState message={t('race:spoiler.closed')} /> : <SpoilerPanel />;
};

export { SpoilerSlot };
