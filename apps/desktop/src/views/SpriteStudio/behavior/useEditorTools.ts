/* @layer renderer-hooks @kind logic */
import { createElement } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { ToolGroup } from '@drizztdourden08/tessera/primitives';
import { ToolSwitch } from '../sub-components/ToolSwitch';
import { UnderSelect } from '../sub-components/UnderSelect';
import { ViewModeSwitch } from '../sub-components/ViewModeSwitch';
import { ZoomSelect } from '../sub-components/ZoomSelect';
import type { PictureEditor } from './picture-editor.type';

const useEditorTools = (editor: PictureEditor): ToolGroup[] => {
  const t = useT();

  return [
    { id: 'view', label: t('views-sprite-studio:editor.view'), content: createElement(ViewModeSwitch, { editor }) },
    { id: 'under', label: t('views-sprite-studio:editor.under'), content: createElement(UnderSelect, { editor }) },
    { id: 'zoom', label: t('views-sprite-studio:editor.zoom'), content: createElement(ZoomSelect, { editor }) },
    { id: 'tools', label: t('views-sprite-studio:editor.tools'), content: createElement(ToolSwitch, { editor }) },
  ];
};

export { useEditorTools };
