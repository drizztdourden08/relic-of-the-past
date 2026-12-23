/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { SidePanel } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { LayoutRefsContext, layoutRefsOf } from '@app/hud-layout-editing/layout-refs';
import { useSayWords } from '@app/hud-layout-editing/words-text';
import { INSPECTOR_PANEL, OUTLINE_PANEL, PANEL_WIDTHS } from '../HudLayoutEditor.constants';
import { InspectorRail } from './InspectorRail';
import { OutlineRail } from './OutlineRail';
import { PalettePanel } from './PalettePanel';
import { ScreenSettings } from './ScreenSettings';
import { ScreensPanel } from './ScreensPanel';
import { StageColumn } from './StageColumn';
import type { EditorBodyProps } from './EditorBody.type';

const EditorBody = (props: EditorBodyProps) => {
  const t = useT();
  const say = useSayWords();
  const { editor } = props;
  const { layout, root } = editor;
  const width = window.innerWidth < PANEL_WIDTHS.narrowBelow ? PANEL_WIDTHS.narrow : PANEL_WIDTHS.wide;
  const refs = useMemo(() => layoutRefsOf({ layout, rootKey: root.key, t, say }), [layout, root.key, say, t]);

  return (
    <LayoutRefsContext.Provider value={refs}>
      <Box className="hud-editor__body">
        <SidePanel
          {...OUTLINE_PANEL}
          width={width}
          title={t('hud-editor:panel.outline')}
          containers={[
            { title: t('hud-editor:panel.screens'), content: <ScreensPanel editor={editor} /> },
            { title: t('hud-editor:panel.layers'), content: <OutlineRail editor={editor} /> },
          ]}
        />

        <StageColumn editor={editor} />

        <SidePanel
          side="end"
          {...INSPECTOR_PANEL}
          width={width}
          title={t('hud-editor:panel.inspector')}
          containers={[
            { title: t('hud-editor:panel.selected'), content: <InspectorRail editor={editor} /> },
            { title: t('hud-editor:panel.screen-settings'), content: <ScreenSettings editor={editor} /> },
            { title: t('hud-editor:panel.palette'), content: <PalettePanel editor={editor} /> },
          ]}
        />
      </Box>
    </LayoutRefsContext.Provider>
  );
};

export { EditorBody };
