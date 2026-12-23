/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useRef, useState } from 'react';
import { useEditorPacks } from './useEditorPacks';
import { useLayoutInUseChoice } from './useLayoutInUseChoice';
import { AUTO_PACK_ID } from '@rotp/input-mapping';
import { DEFAULT_LAYOUT, validateLayout } from '@rotp/hud';
import { useHudWords } from '@app/hooks/useHudWords';
import { usePlacedLayout } from '@app/views/HudLayoutView';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useGlyphPacks } from './useGlyphPacks';
import { useEditorKeys } from './useEditorKeys';
import { useLayoutActions } from './useLayoutActions';
import { useLayoutDraft } from './useLayoutDraft';
import { useNodeEdits } from './useNodeEdits';
import { useEditorSchemes } from './useEditorSchemes';
import { useSampleState } from './useSampleState';
import { usePreview } from './preview';
import { useCurrentRoot } from './layout-roots';
import { selectedNodeOf } from './node-edits';
import { ownNodesOf } from './node-marks';
import { slotLookup } from './flex-slots';
import { solveLookup } from './grid-solve-lookup';
import { EDITOR_GROUNDS } from '@app/views/HudLayoutEditor/HudLayoutEditor.constants';
import type { GlyphPosition } from '@app/hud/custom-glyph-store';
import type { HudLayout } from '@rotp/hud';
import type { HudLayoutEditorProps } from '@app/views/HudLayoutEditor/HudLayoutEditor.type';

const useHudLayoutEditor = (props: HudLayoutEditorProps) => {
  const { layoutId, onCommitted } = props;

  const glyphs = useGlyphPacks();
  const schemes = useEditorSchemes();
  const liveLayoutId = useHudLayoutStore((s) => s.layoutId);
  const openId = useRef(layoutId ?? liveLayoutId);

  const inUse = useLayoutInUseChoice(schemes);
  const { afterSave } = inUse;

  const committed = useCallback((saved: HudLayout, openedFrom: string | null) => {
    afterSave(saved.id, openedFrom);
    onCommitted?.(saved);
  }, [afterSave, onCommitted]);

  const draft = useLayoutDraft(openId.current, committed);
  const layout = draft.draft ?? DEFAULT_LAYOUT;
  const root = useCurrentRoot(layout, draft.apply);
  const edits = useNodeEdits(root.apply, root.key);
  const actions = useLayoutActions(draft, schemes.reassign);
  useEditorKeys({ undo: draft.undo, redo: draft.redo, save: () => { void actions.save(); } });

  const preview = usePreview();
  const [ground, setGround] = useState(EDITOR_GROUNDS[0]?.file ?? '');

  const packId = layout.glyphPack ?? AUTO_PACK_ID;
  const slots = schemes.selected?.slots ?? [];

  const sample = useSampleState({ packId, packs: glyphs.packs, slots, preview });
  const words = useHudWords();
  const ctx = useMemo(
    () => ({ hearts: sample.hearts, filledSlots: sample.filledSlots, scope: sample.dataScope, words }),
    [sample.dataScope, sample.filledSlots, sample.hearts, words],
  );
  const placed = usePlacedLayout(root.doc, sample.view, ctx);
  const own = useMemo(() => ownNodesOf(root.doc, placed.all), [placed.all, root.doc]);
  const gridSolve = useMemo(() => solveLookup(placed.all, ctx), [ctx, placed.all]);
  const flexSlots = useMemo(() => slotLookup(placed.all), [placed.all]);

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
    glyphs, draft, edits, actions, inUse, preview, ground, setGround, layout, root, doc, packId, slots,
    sample, words, placed, own, gridSolve, flexSlots, positions, createPack, deletePack, target, selected, validation,
  };
};

export { useHudLayoutEditor };
