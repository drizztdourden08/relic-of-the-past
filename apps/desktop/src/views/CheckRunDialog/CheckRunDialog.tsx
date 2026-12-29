/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { Button } from '@drizztdourden08/tessera/primitives';
import { CheckRun } from '@rotp/design';
import type { RunBuild } from '@rotp/run-record';
import { useOpenState } from '@app/hooks/useOpenState';
import { pickRunFile } from '@app/storage/run-files';
import { checkRunWords } from './CheckRunDialog.constants';
import { BuildsLine } from './sub-components/BuildsLine';

const CheckRunDialog = () => {
  const t = useT();
  const { open, handleOpen, handleClose } = useOpenState();
  const words = useMemo(() => checkRunWords(t), [t]);
  const renderBuilds = useCallback((builds: readonly RunBuild[]) => <BuildsLine builds={builds} />, []);

  return (
    <>
      <Button size="sm" variant="secondary" onClick={handleOpen}>{t('widgets:timer.check.open')}</Button>
      <DialogShell open={open} onClose={handleClose} title={t('widgets:timer.check.open')} size="md">
        {open && <CheckRun words={words} onPick={pickRunFile} renderBuilds={renderBuilds} />}
      </DialogShell>
    </>
  );
};

export { CheckRunDialog };
