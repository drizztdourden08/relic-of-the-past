/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { StudioLayout } from '@drizztdourden08/tessera/composites';
import { Status } from '@drizztdourden08/tessera/primitives';
import { STUDIO_EDITOR_MIN_WIDTH, StudioPanelContent } from '@app/studio';
import { packWith } from '../behavior/pack-with';
import { useDrawingGuard } from '../behavior/useDrawingGuard';
import { useEditorBar } from '../behavior/useEditorBar';
import { useEditorTools } from '../behavior/useEditorTools';
import { usePictureEditor } from '../behavior/usePictureEditor';
import { COLOR_PANEL_WIDTH, POSE_PANEL_WIDTH } from '../SpriteStudio.constants';
import { ColorSection } from './ColorSection';
import { EditorNotices } from './EditorNotices';
import type { EditScreenProps } from './EditScreen.type';
import { PictureStage } from './PictureStage';
import { PoseList } from './PoseList';
import { TileSection } from './TileSection';

const EditScreen = ({ model, pack, target, game }: EditScreenProps) => {
  const t = useT();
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
  const toolbar = useEditorTools(editor);

  return (
    <StudioLayout
      editorLabel={t('views-sprite-studio:editor.label', { name: target.name })}
      compactToolbar
      editorMinWidth={STUDIO_EDITOR_MIN_WIDTH}
      bar={{
        title: target.name,
        caption: pack.name,
        status: (
          <Status tone={editor.draft.changes > 0 ? 'warning' : 'neutral'} variant="pill" size="sm">
            {t('views-sprite-studio:editor.changes', { count: editor.draft.changes })}
          </Status>
        ),
        groups,
        notices: <EditorNotices editor={editor} packId={pack.id} bxel={bxel} />,
      }}
      toolbar={toolbar}
      start={{
        title: t('views-sprite-studio:poses.title'),
        width: POSE_PANEL_WIDTH,
        storageKey: 'sprite-studio-poses',
        content: <StudioPanelContent><PoseList editor={editor} /></StudioPanelContent>,
      }}
      end={{
        title: t('views-sprite-studio:colors.title'),
        width: COLOR_PANEL_WIDTH,
        storageKey: 'sprite-studio-colors',
        content: (
          <StudioPanelContent>
            <ColorSection editor={editor} />
            <TileSection editor={editor} />
          </StudioPanelContent>
        ),
      }}
    >
      <PictureStage editor={editor} />
    </StudioLayout>
  );
};

export { EditScreen };
