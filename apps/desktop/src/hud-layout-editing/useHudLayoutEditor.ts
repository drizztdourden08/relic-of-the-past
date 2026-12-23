/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useRef, useState } from 'react';
import { AUTO_PACK_ID } from '@rotp/input-mapping';
import { DEFAULT_LAYOUT, validateLayout } from '@rotp/hud';
import { usePlacedLayout } from '@app/views/HudLayoutView';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useT } from '@drizztdourden08/brock-react';
import { useGlyphPacks } from './useGlyphPacks';
import { useEditorKeys } from './useEditorKeys';
import { useLayoutActions } from './useLayoutActions';
import { useLayoutDraft } from './useLayoutDraft';
import { useNodeEdits } from './useNodeEdits';
import { useEditorSchemes } from './useEditorSchemes';
import { useSampleState } from './useSampleState';
import { selectedNodeOf } from './node-edits';
import { slotLookup } from './flex-slots';
import { solveLookup } from './grid-solve-lookup';
import { EDITOR_GROUNDS, EDITOR_RATIOS } from '@app/views/HudLayoutEditor/HudLayoutEditor.constants';
import type { GlyphPosition } from '@app/hud/custom-glyph-store';
import type { HudLayout } from '@rotp/hud';
import type { HudLayoutEditorProps } from '@app/views/HudLayoutEditor/HudLayoutEditor.type';

const useHudLayoutEditor = (props: HudLayoutEditorProps) => {
  const t = useT();
  const { layoutId, onCommitted } = props;

  const glyphs = useGlyphPacks();
  const schemes = useEditorSchemes();
  const liveLayoutId = useHudLayoutStore((s) => s.layoutId);
  const openId = useRef(layoutId ?? liveLayoutId);

  const committed = useCallback((saved: HudLayout) => {
    const scheme = schemes.selected?.id;
    if (scheme) void schemes.assignLayout(scheme, saved.id);
    onCommitted?.(saved);
  }, [onCommitted, schemes]);

  const draft = useLayoutDraft(openId.current, committed);
  const edits = useNodeEdits(draft.apply);
  const actions = useLayoutActions(draft);
  useEditorKeys({ undo: draft.undo, redo: draft.redo, save: () => { void actions.save(); } });

  const [ratioId, setRatioId] = useState(EDITOR_RATIOS[0].id);
  const [ground, setGround] = useState(EDITOR_GROUNDS[0]?.file ?? '');

  const layout = draft.draft ?? DEFAULT_LAYOUT;
  const packId = layout.glyphPack ?? AUTO_PACK_ID;
  const ratio = EDITOR_RATIOS.find((entry) => entry.id === ratioId) ?? EDITOR_RATIOS[0];
  const slots = schemes.selected?.slots ?? [];

  const sample = useSampleState({ packId, packs: glyphs.packs, slots, view: ratio.view });
  const ctx = useMemo(
    () => ({ hearts: sample.hearts, filledSlots: sample.filledSlots, scope: sample.dataScope }),
    [sample.dataScope, sample.filledSlots, sample.hearts],
  );
  const placed = usePlacedLayout(layout, sample.view, ctx);
  const gridSolve = useMemo(() => solveLookup(placed.all, ctx), [ctx, placed.all]);
  const flexSlots = useMemo(() => slotLookup(placed.all), [placed.all]);

  const positions = useMemo(
    () => sample.slots
      .map((slot) => slot.position)
      .filter((position): position is GlyphPosition => Boolean(position)),
    [sample.slots],
  );

  const createPack = useCallback(async () => {
    const pack = await glyphs.createPack(t('hud-editing:glyph-pack.default-name', { n: glyphs.custom.length + 1 }));
    if (pack) draft.setGlyphPack(pack.id);
  }, [draft, glyphs, t]);

  const deletePack = useCallback(async (id: string) => {
    await glyphs.deletePack(id);
    if (packId === id) draft.setGlyphPack(AUTO_PACK_ID);
  }, [draft, glyphs, packId]);

  const target = edits.targetId(draft.draft);
  const selected = selectedNodeOf(draft.draft, edits.selectedId);
  const validation = useMemo(() => validateLayout(layout), [layout]);

  return {
    glyphs, draft, edits, actions, setRatioId, ground, setGround, layout, packId, ratio, slots,
    sample, placed, gridSolve, flexSlots, positions, createPack, deletePack, target, selected, validation,
  };
};

export { useHudLayoutEditor };
