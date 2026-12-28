/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { useOpenState } from '@app/hooks/useOpenState';
import { RunCardDialog } from '@app/views/RunCardDialog';
import { useSeedFacts } from '../behavior/useSeedFacts';
import type { RunHistoryProps } from '../RunHistory.type';

const SeedCardButton = ({ profileId }: RunHistoryProps) => {
  const t = useT();
  const seed = useSeedFacts(profileId);
  const { open, handleOpen, handleClose } = useOpenState();

  if (seed === null) return null;
  return (
    <>
      <Button size="sm" variant="secondary" onClick={handleOpen}>{t('widgets:timer.card.showSeed')}</Button>
      <RunCardDialog open={open} onClose={handleClose} run={null} seed={seed} />
    </>
  );
};

export { SeedCardButton };
