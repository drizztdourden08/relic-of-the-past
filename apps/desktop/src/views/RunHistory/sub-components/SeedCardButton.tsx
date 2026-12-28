/* @layer renderer-components @kind component */
import { useCallback, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { RunCardDialog } from '@app/views/RunCardDialog';
import { useSeedFacts } from '../behavior/useSeedFacts';
import type { RunHistoryProps } from '../RunHistory.type';

const SeedCardButton = ({ profileId }: RunHistoryProps) => {
  const t = useT();
  const seed = useSeedFacts(profileId);
  const [open, setOpen] = useState(false);
  const handleOpen = useCallback(() => setOpen(true), []);
  const handleClose = useCallback(() => setOpen(false), []);

  if (seed === null) return null;
  return (
    <>
      <Button size="sm" variant="secondary" onClick={handleOpen}>{t('widgets:timer.card.showSeed')}</Button>
      <RunCardDialog open={open} onClose={handleClose} run={null} seed={seed} />
    </>
  );
};

export { SeedCardButton };
