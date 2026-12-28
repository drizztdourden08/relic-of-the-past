/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { SegmentedControl } from '@drizztdourden08/tessera/primitives';
import type { EditorPartProps } from '../behavior/editor-screen.type';
import { STUDIO_TOOLS } from '../SpriteStudio.constants';

const ToolSwitch = ({ editor }: EditorPartProps) => {
  const t = useT();
  const { tools } = editor;

  return (
    <SegmentedControl
      size="sm"
      aria-label={t('views-sprite-studio:editor.tools')}
      value={tools.tool}
      options={STUDIO_TOOLS.map((tool) => ({ value: tool, label: t(`views-sprite-studio:tool.${tool}`) }))}
      onChange={tools.setTool}
    />
  );
};

export { ToolSwitch };
