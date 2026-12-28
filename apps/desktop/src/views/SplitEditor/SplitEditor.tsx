/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { useOpenState } from '@app/hooks/useOpenState';
import { SplitEditorDialog } from './sub-components/SplitEditorDialog';
import './SplitEditor.css';

const SplitEditor = () => {
  const t = useT();
  const { open, handleOpen, handleClose } = useOpenState();

  return (
    <>
      <Button size="sm" variant="secondary" onClick={handleOpen}>{t('widgets:timer.editor.open')}</Button>
      <SplitEditorDialog open={open} onClose={handleClose} />
    </>
  );
};

export { SplitEditor };
