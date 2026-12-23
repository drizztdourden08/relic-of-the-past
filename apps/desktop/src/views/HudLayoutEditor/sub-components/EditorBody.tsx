/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { SidePanel } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { INSPECTOR_PANEL, OUTLINE_PANEL, PANEL_WIDTHS } from '../HudLayoutEditor.constants';
import { InspectorRail } from './InspectorRail';
import { OutlineRail } from './OutlineRail';
import { StageColumn } from './StageColumn';
import type { EditorBodyProps } from './EditorBody.type';

const EditorBody = (props: EditorBodyProps) => {
  const t = useT();
  const { editor } = props;
  const width = window.innerWidth < PANEL_WIDTHS.narrowBelow ? PANEL_WIDTHS.narrow : PANEL_WIDTHS.wide;

  return (
    <Box className="hud-editor__body">
      <SidePanel
        {...OUTLINE_PANEL}
        width={width}
        title={t('hud-editor:panel.outline')}
        containers={[{ title: t('hud-editor:panel.layers'), content: <OutlineRail editor={editor} /> }]}
      />

      <StageColumn editor={editor} />

      <SidePanel
        side="end"
        {...INSPECTOR_PANEL}
        width={width}
        title={t('hud-editor:panel.inspector')}
        containers={[{ title: t('hud-editor:panel.selected'), content: <InspectorRail editor={editor} /> }]}
      />
    </Box>
  );
};

export { EditorBody };
