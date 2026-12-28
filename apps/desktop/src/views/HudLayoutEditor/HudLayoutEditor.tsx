/* @layer renderer-components @kind component */
import { Box, DensityScope } from '@drizztdourden08/tessera/primitives';
import { useReducedMotion } from '@app/compounds/HudNodeRenderer';
import { takesMenuParts } from '@app/hud-layout-editing/layout-refs';
import { MotionPreviewContext, useMotionPreviewState } from '@app/hud-layout-editing/motion-preview';
import { useHudLayoutEditor } from '@app/hud-layout-editing/useHudLayoutEditor';
import { targetTitle } from '@app/hud-layout-editing/node-name';
import { HudPacks } from '@app/views/HudPacks';
import { EditorBody } from './sub-components/EditorBody';
import { EditorTitleBar } from './sub-components/EditorTitleBar';
import { EditorToolbar } from './sub-components/EditorToolbar';
import { InUsePicker } from './sub-components/InUsePicker';
import { LayoutNameDialog } from './sub-components/LayoutNameDialog';
import { PartNameDialog } from './sub-components/PartNameDialog';
import './HudLayoutEditor.css';
import type { HudLayoutEditorProps } from './HudLayoutEditor.type';
import { useT } from '@drizztdourden08/brock-react';

const HudLayoutEditor = (props: HudLayoutEditorProps) => {
  const t = useT();
  const editor = useHudLayoutEditor(props);
  const { glyphs, draft, edits, actions, validation, layout, root, sample, target, partView, partTools } = editor;

  const motionPreview = useMotionPreviewState(useReducedMotion());

  return (
    <MotionPreviewContext.Provider value={motionPreview}>
      <Box className="hud-editor-portal">
        <DensityScope density="compact">
            <Box className="hud-editor">
              <EditorTitleBar
                layout={layout}
                dirty={draft.dirty}
                busy={draft.busy}
                errors={validation.errors}
                canUndo={draft.canUndo}
                canRedo={draft.canRedo}
                onBack={actions.leave}
                onUndo={editor.steps.undo}
                onRedo={editor.steps.redo}
                onRename={() => actions.naming.askRename(layout)}
                onSave={() => { void actions.save(); }}
                onSaveAs={actions.naming.askSaveAs}
              >
                <InUsePicker inUse={editor.inUse} layouts={draft.layouts} />
                <HudPacks host={editor} />
              </EditorTitleBar>
              <LayoutNameDialog naming={actions.naming} />
              <PartNameDialog naming={partTools.naming} />
              <EditorToolbar
                insert={edits.insert}
                layouts={draft.layouts}
                draftId={layout.id}
                onStartFrom={actions.open}
                slotNumbers={sample.slots.map((slot) => slot.index)}
                glyphPacks={glyphs.packs}
                targetLabel={targetTitle(root.doc, target, t, sample.slots)}
                parts={layout.parts}
                openPart={partView.opened?.name}
                inMenu={takesMenuParts(root.picked)}
              />

              <EditorBody editor={editor} />
            </Box>
        </DensityScope>
      </Box>
    </MotionPreviewContext.Provider>
  );
};

export { HudLayoutEditor };
