/* @layer renderer-hooks @kind logic */
import { createElement } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { ToolGroup } from '@drizztdourden08/tessera/primitives';
import { FileButtons } from '../sub-components/FileButtons';
import { FinishButtons } from '../sub-components/FinishButtons';
import { HistoryButtons } from '../sub-components/HistoryButtons';
import type { EditorBarParams } from './editor-bar.type';

const useEditorBar = ({ editor, onBack, onSeeInGame, onOpenInBxel }: EditorBarParams): ToolGroup[] => {
  const t = useT();

  return [
    { id: 'history', label: t('views-sprite-studio:bar.history'), content: createElement(HistoryButtons, { editor }) },
    { id: 'file', label: t('views-sprite-studio:bar.file'), content: createElement(FileButtons, { editor, onOpenInBxel }) },
    { id: 'finish', label: t('views-sprite-studio:bar.finish'), content: createElement(FinishButtons, { editor, onBack, onSeeInGame }) },
  ];
};

export { useEditorBar };
