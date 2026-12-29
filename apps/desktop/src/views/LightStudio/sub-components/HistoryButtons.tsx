/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import { useLightStudioStore } from '@app/stores/light-studio-store';

const HistoryButtons = () => {
  const t = useT();
  const { past, future, undo, redo } = useLightStudioStore();

  return (
    <>
      <Button size="sm" variant="ghost" icon={<Icon name="undo-2" />} disabled={past.length === 0} onClick={undo}>{t('light-studio:action.undo')}</Button>
      <Button size="sm" variant="ghost" icon={<Icon name="redo-2" />} disabled={future.length === 0} onClick={redo}>{t('light-studio:action.redo')}</Button>
    </>
  );
};

export { HistoryButtons };
