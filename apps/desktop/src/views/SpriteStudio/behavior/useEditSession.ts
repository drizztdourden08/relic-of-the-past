/* @layer renderer-components @kind hook */
import type { ToolGroup } from '@drizztdourden08/tessera/primitives';
import type { EditScreenProps } from '../sub-components/EditScreen.type';
import { packWith } from './pack-with';
import type { PictureEditor } from './picture-editor.type';
import { useDrawingGuard } from './useDrawingGuard';
import { useEditorBar } from './useEditorBar';
import { usePictureEditor } from './usePictureEditor';

const useEditSession = ({ model, pack, target, game }: EditScreenProps): { editor: PictureEditor; groups: ToolGroup[] } => {
  const { host, view, actions } = model;
  const replacement = pack.replacements.find((candidate) => candidate.target === target.id);
  const editor = usePictureEditor({ target, game, replacement, onSave: actions.saveReplacement });
  const { bxel } = host;
  useDrawingGuard({ name: target.name, dirty: editor.draft.changes > 0, save: editor.save, hold: view.holdDrawing });
  const groups = useEditorBar({
    editor,
    onBack: view.closeEditor,
    onSeeInGame: () => view.openPreview(packWith(pack, editor.drawn())),
    onOpenInBxel: bxel && (() => {
      const drawn = editor.drawn();
      if (editor.draft.changes > 0) void actions.saveReplacement(drawn);
      bxel.open(packWith(pack, drawn), target.id);
    }),
  });
  return { editor, groups };
};

export { useEditSession };
