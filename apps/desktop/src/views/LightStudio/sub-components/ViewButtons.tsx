/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Toggle } from '@drizztdourden08/tessera/primitives';
import { useLightStageStore } from '@app/stores/light-stage-store';

const ViewButtons = () => {
  const t = useT();
  const { isGridShown, toggleGrid, setView } = useLightStageStore();

  return (
    <>
      <Toggle size="sm" label={t('light-studio:view.grid')} checked={isGridShown} onChange={toggleGrid} />
      <Button size="sm" variant="ghost" onClick={() => setView({ left: 0, top: 0, zoom: 0 })}>{t('light-studio:view.fit')}</Button>
    </>
  );
};

export { ViewButtons };
