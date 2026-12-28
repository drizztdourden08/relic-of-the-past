/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Select } from '@drizztdourden08/tessera/primitives';
import type { EditorPartProps } from '../behavior/editor-screen.type';
import { ZOOM_STEPS } from '../SpriteStudio.constants';

const ZoomSelect = ({ editor }: EditorPartProps) => {
  const t = useT();
  const { view } = editor;

  return (
    <Select
      size="sm"
      aria-label={t('views-sprite-studio:editor.zoom')}
      value={String(view.zoom)}
      options={ZOOM_STEPS.map((zoom) => ({ value: String(zoom), label: t('views-sprite-studio:editor.zoomValue', { zoom }) }))}
      onChange={(zoom) => view.setZoom(Number(zoom))}
    />
  );
};

export { ZoomSelect };
