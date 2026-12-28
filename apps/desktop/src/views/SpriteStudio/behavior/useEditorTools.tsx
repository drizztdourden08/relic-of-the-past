/* @layer renderer-hooks @kind logic */
import { useT } from '@drizztdourden08/brock-react';
import { SegmentedControl, Select } from '@drizztdourden08/tessera/primitives';
import type { ToolGroup } from '@drizztdourden08/tessera/primitives';
import type { PictureEditor } from './picture-editor.type';
import { PICTURE_MODES, STUDIO_TOOLS, UNDER_MODES, ZOOM_STEPS } from '../SpriteStudio.constants';

const useEditorTools = (editor: PictureEditor): ToolGroup[] => {
  const t = useT();
  const { view, tools } = editor;
  const modes = view.pose ? PICTURE_MODES : PICTURE_MODES.filter((mode) => mode === 'sheet');

  return [
    {
      id: 'view',
      label: t('views-sprite-studio:editor.view'),
      content: (
        <SegmentedControl
          size="sm"
          aria-label={t('views-sprite-studio:editor.view')}
          value={view.sheet ? 'sheet' : view.mode}
          options={modes.map((mode) => ({ value: mode, label: t(`views-sprite-studio:mode.${mode}`) }))}
          onChange={view.setMode}
        />
      ),
    },
    {
      id: 'under',
      label: t('views-sprite-studio:editor.under'),
      content: (
        <Select
          size="sm"
          aria-label={t('views-sprite-studio:editor.under')}
          value={view.under}
          options={UNDER_MODES.map((under) => ({ value: under, label: t(`views-sprite-studio:under.${under}`) }))}
          onChange={(under) => view.setUnder(UNDER_MODES.find((known) => known === under) ?? 'none')}
        />
      ),
    },
    {
      id: 'zoom',
      label: t('views-sprite-studio:editor.zoom'),
      content: (
        <Select
          size="sm"
          aria-label={t('views-sprite-studio:editor.zoom')}
          value={String(view.zoom)}
          options={ZOOM_STEPS.map((zoom) => ({ value: String(zoom), label: t('views-sprite-studio:editor.zoomValue', { zoom }) }))}
          onChange={(zoom) => view.setZoom(Number(zoom))}
        />
      ),
    },
    {
      id: 'tools',
      label: t('views-sprite-studio:editor.tools'),
      content: (
        <SegmentedControl
          size="sm"
          aria-label={t('views-sprite-studio:editor.tools')}
          value={tools.tool}
          options={STUDIO_TOOLS.map((tool) => ({ value: tool, label: t(`views-sprite-studio:tool.${tool}`) }))}
          onChange={tools.setTool}
        />
      ),
    },
  ];
};

export { useEditorTools };
