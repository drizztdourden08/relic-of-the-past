/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { useSplitEditorStore } from '@app/stores/split-editor-store';

const EditSplitsButton = () => {
  const t = useT();
  const show = useSplitEditorStore((s) => s.show);
  return <Button size="sm" variant="secondary" onClick={show}>{t('widgets:timer.editor.open')}</Button>;
};

export { EditSplitsButton };
