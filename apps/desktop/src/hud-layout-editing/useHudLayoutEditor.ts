/* @layer renderer-components @kind hook */
import { useMemo, useState } from 'react';
import { useEditorPacks } from './useEditorPacks';
import { AUTO_PACK_ID } from '@rotp/input-mapping';
import { DEFAULT_LAYOUT, validateLayout } from '@rotp/hud';
import { useHudWords } from '@app/hooks/useHudWords';
import { useGlyphPacks } from './useGlyphPacks';
import { useEditorKeys } from './useEditorKeys';
import { useLayoutActions } from './useLayoutActions';
import { useJump } from './useJump';
import { useNodeEdits } from './useNodeEdits';
import { useEditorSchemes } from './useEditorSchemes';
import { padCore } from './sample-pads';
import { useSampleState } from './useSampleState';
import { usePreview } from './preview';
import { useOpenedDraft } from './useOpenedDraft';
import { usePartTools } from './part-tools';
import { usePartUndo, usePartView } from './part-view';
import { useCurrentRoot } from './layout-roots';
import { selectedNodeOf } from './node-edits';
import { useStagePlacing } from './useStagePlacing';
import { NO_SLOTS } from './hud-layout-editor.constants';
import { EDITOR_GROUNDS } from '@app/views/HudLayoutEditor/HudLayoutEditor.constants';
import type { GlyphPosition } from '@app/hud/custom-glyph-store';
import type { HudLayoutEditorProps } from '@app/views/HudLayoutEditor/HudLayoutEditor.type';

const useHudLayoutEditor = (props: HudLayoutEditorProps) => {
  const glyphs = useGlyphPacks();
  const schemes = useEditorSchemes();
  const { draft, inUse } = useOpenedDraft(props, schemes, glyphs.refresh);
  const layout = draft.draft ?? DEFAULT_LAYOUT;
  const root = useCurrentRoot(layout, draft.apply);
  const edits = useNodeEdits(root.apply, root.key);
  const jump = useJump(root, edits);
  const partView = usePartView({ layout, root, edits, jump });
  const partTools = usePartTools({ layout, root, step: draft.step, edits, view: partView });
  const actions = useLayoutActions(draft, schemes.reassign);
  const steps = usePartUndo({ draft, follow: partView.follow });
  useEditorKeys({ ...steps, save: () => { void actions.save(); } });

  const preview = usePreview();
  const [ground, setGround] = useState(EDITOR_GROUNDS[0]?.file ?? '');

  const packId = layout.glyphPack ?? AUTO_PACK_ID;
  const { slots = NO_SLOTS, core = null } = schemes.selected ?? {};
  const { packs } = glyphs;
  const pressCore = useMemo(() => padCore(preview.controller, core), [core, preview.controller]);

  const base = useSampleState({ packId, packs, slots, preview });
  const plainWords = useHudWords();
  const words = useMemo(
    () => ({ ...plainWords, texts: { place_name: base.mapPage?.texts.dungeon_name ?? '' } }), [base.mapPage, plainWords],
  );
  const stage = useStagePlacing(
    { ...partView.stage, sample: base, words, preview, glyphs: { core: pressCore, packId, packs } },
    { doc: root.doc, selectedId: edits.selectedId },
  );
  const { sample } = stage;

  const positions = useMemo(
    () => sample.slots
      .map((slot) => slot.position)
      .filter((position): position is GlyphPosition => Boolean(position)),
    [sample.slots],
  );

  const { createPack, deletePack } = useEditorPacks({ glyphs, packId, setGlyphPack: draft.setGlyphPack });

  const doc = draft.draft ? root.doc : null;
  const target = edits.targetId(doc);
  const selected = selectedNodeOf(doc, edits.selectedId);
  const validation = useMemo(() => validateLayout(layout), [layout]);

  return {
    glyphs, draft, edits, jump, actions, inUse, preview, ground, setGround, layout, root, doc, packId, slots,
    ...stage, words, positions, createPack, deletePack, target, selected, validation,
    partView, partTools, steps,
  };
};

export { useHudLayoutEditor };
