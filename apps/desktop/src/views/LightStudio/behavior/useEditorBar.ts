/* @layer renderer-hooks @kind hook */
import { createElement } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { ToolGroup } from '@drizztdourden08/tessera/primitives';
import { AreaButtons } from '../sub-components/AreaButtons';
import { HistoryButtons } from '../sub-components/HistoryButtons';
import { PictureSwitch } from '../sub-components/PictureSwitch';
import type { EditorBarInput } from '../sub-components/StudioEditor.type';
import { ToolSwitch } from '../sub-components/ToolSwitch';
import { ViewButtons } from '../sub-components/ViewButtons';

const useEditorBar = (input: EditorBarInput): { groups: ToolGroup[]; toolbar: ToolGroup[] } => {
  const t = useT();

  return {
    groups: [
      { id: 'history', label: t('light-studio:group.history'), content: createElement(HistoryButtons) },
      { id: 'screen', label: t('light-studio:group.screen'), content: createElement(AreaButtons, input) },
    ],
    toolbar: [
      { id: 'tools', label: t('light-studio:group.tools'), content: createElement(ToolSwitch) },
      { id: 'picture', label: t('light-studio:group.picture'), content: createElement(PictureSwitch) },
      { id: 'grid', label: t('light-studio:group.view'), content: createElement(ViewButtons) },
    ],
  };
};

export { useEditorBar };
