/* @layer renderer-components @kind component */
import { useCallback, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { SplitEditorDialog } from './sub-components/SplitEditorDialog';

const SplitEditor = () => {
  const t = useT();
  const [open, setOpen] = useState(false);
  const handleOpen = useCallback(() => setOpen(true), []);
  const handleClose = useCallback(() => setOpen(false), []);

  return (
    <>
      <Button size="sm" variant="secondary" onClick={handleOpen}>{t('widgets:timer.editor.open')}</Button>
      <SplitEditorDialog open={open} onClose={handleClose} />
    </>
  );
};

export { SplitEditor };
