/* @layer renderer-components @kind component */
import { useCallback, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { Button } from '@drizztdourden08/tessera/primitives';
import { CheckRun } from '@rotp/design';
import { pickRunFile } from '@app/storage/run-files';
import { checkRunWords } from './CheckRunDialog.constants';

const CheckRunDialog = () => {
  const t = useT();
  const [open, setOpen] = useState(false);
  const words = useMemo(() => checkRunWords(t), [t]);
  const handleOpen = useCallback(() => setOpen(true), []);
  const handleClose = useCallback(() => setOpen(false), []);

  return (
    <>
      <Button size="sm" variant="secondary" onClick={handleOpen}>{t('widgets:timer.check.open')}</Button>
      <DialogShell open={open} onClose={handleClose} title={t('widgets:timer.check.open')} size="md">
        {open && <CheckRun words={words} onPick={pickRunFile} />}
      </DialogShell>
    </>
  );
};

export { CheckRunDialog };
