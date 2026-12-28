/* @layer renderer-hooks @kind logic */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import type { ToolGroup } from '@drizztdourden08/tessera/primitives';
import type { PictureEditor } from './picture-editor.type';

type EditorBarParams = { editor: PictureEditor; onBack: () => void; onSeeInGame?: () => void; onOpenInBxel?: () => void };

const useEditorBar = ({ editor, onBack, onSeeInGame, onOpenInBxel }: EditorBarParams): ToolGroup[] => {
  const t = useT();
  const { draft, png } = editor;

  return [
    {
      id: 'history',
      label: t('views-sprite-studio:bar.history'),
      content: (
        <>
          <Button size="sm" variant="ghost" icon={<Icon name="undo-2" />} disabled={draft.changes === 0} onClick={draft.undo}>{t('views-sprite-studio:action.undo')}</Button>
          <Button size="sm" variant="ghost" icon={<Icon name="redo-2" />} disabled={!draft.canRedo} onClick={draft.redo}>{t('views-sprite-studio:action.redo')}</Button>
        </>
      ),
    },
    {
      id: 'file',
      label: t('views-sprite-studio:bar.file'),
      content: (
        <>
          <Button size="sm" variant="secondary" icon={<Icon name="upload" />} onClick={() => void png.importPng()}>{t('views-sprite-studio:action.importPng')}</Button>
          <Button size="sm" variant="secondary" icon={<Icon name="download" />} onClick={() => void png.savePng()}>{t('views-sprite-studio:action.savePng')}</Button>
          <Button size="sm" variant="secondary" icon={<Icon name="external-link" />} disabled={!onOpenInBxel} onClick={onOpenInBxel}>{t('views-sprite-studio:action.openInBxel')}</Button>
        </>
      ),
    },
    {
      id: 'finish',
      label: t('views-sprite-studio:bar.finish'),
      content: (
        <>
          <Button size="sm" variant="secondary" icon={<Icon name="eye" />} disabled={!onSeeInGame} onClick={onSeeInGame}>{t('views-sprite-studio:action.seeInGame')}</Button>
          <Button size="sm" variant="ghost" onClick={onBack}>{t('views-sprite-studio:action.backToList')}</Button>
          <Button size="sm" variant="primary" icon={<Icon name="save" />} disabled={draft.changes === 0} onClick={editor.save}>{t('views-sprite-studio:action.save')}</Button>
        </>
      ),
    },
  ];
};

export { useEditorBar };
