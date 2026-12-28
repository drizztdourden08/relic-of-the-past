/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { SegmentedControl } from '@drizztdourden08/tessera/primitives';
import type { EditorPartProps } from '../behavior/editor-screen.type';
import { PICTURE_MODES } from '../SpriteStudio.constants';

const ViewModeSwitch = ({ editor }: EditorPartProps) => {
  const t = useT();
  const { view } = editor;
  const modes = view.pose ? PICTURE_MODES : PICTURE_MODES.filter((mode) => mode === 'sheet');

  return (
    <SegmentedControl
      size="sm"
      aria-label={t('views-sprite-studio:editor.view')}
      value={view.sheet ? 'sheet' : view.mode}
      options={modes.map((mode) => ({ value: mode, label: t(`views-sprite-studio:mode.${mode}`) }))}
      onChange={view.setMode}
    />
  );
};

export { ViewModeSwitch };
