/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { declaredDeviceFamily } from '../../HudLayoutView/behavior/declared-family';
import { deviceFamilyOf } from '../../HudLayoutView/behavior/device-family';
import { useGlyphPacks } from '../../HudLayoutView/behavior/useGlyphPacks';
import { usePauseMenuStore } from '@app/stores/pause-menu-store';
import { glyphForBinding } from './glyph-for-binding';
import type { NavLegendEntry } from '../../../compounds/PauseNavLegend';
import type { PauseCursorActions } from '@app/stores/pause-menu-store';
import type { GlyphSource } from '@rotp/input-mapping';
import type { ModernBindings, InputBinding } from '@rotp/game-data';
import type { LegendRow, LegendWords } from '../EnhancedPauseView.type';

const assigningRows = (words: LegendWords): LegendRow[] => [
  { id: 'stop', verb: words.stop, verbs: ['pause'] },
];

const browsingRows = (actions: PauseCursorActions, words: LegendWords): LegendRow[] => [
  { id: 'screen', verb: words.screen, verbs: ['prevScreen', 'nextScreen'] },
  { id: 'move', verb: words.move, verbs: ['up', 'down', 'left', 'right'] },
  ...(actions.confirm ? [{ id: 'confirm', verb: words[actions.confirm], verbs: ['confirm' as const] }] : []),
  ...(actions.pick ? [{ id: 'choose', verb: words.choose, verbs: ['confirm' as const] }] : []),
  ...(actions.back ? [{ id: 'cancel', verb: words.cancel, verbs: ['cancel' as const] }] : []),
  { id: 'close', verb: words.close, verbs: ['pause'] },
];

const rawTextFor = (binding: InputBinding): string => {
  if (binding.type === 'keyboard') return binding.label ?? binding.code.replace(/^(Key|Digit|Numpad)/, '');
  return binding.type === 'none' ? '' : (binding.label ?? '');
};

const textFor = (binding: InputBinding): string => rawTextFor(binding).toUpperCase().replace(/[^A-Z0-9 &]/g, '');

const dedupe = (glyphs: readonly GlyphSource[]): GlyphSource[] => {
  const seen = new Set<string>();
  return glyphs.filter((glyph) => {
    const key = glyph.kind === 'built-in' ? glyph.assetPath : glyph.fileKey;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const heldActions = (actions: PauseCursorActions, canConfirm: boolean): PauseCursorActions =>
  canConfirm ? actions : { ...actions, confirm: null };

const useLegendEntries = (
  bindings: ModernBindings | null,
  glyphPack: string,
  canConfirm: boolean,
  words: LegendWords,
): NavLegendEntry[] => {
  const packs = useGlyphPacks();
  const cursorActions = usePauseMenuStore((s) => s.cursorActions);
  const assigning = usePauseMenuStore((s) => s.state.phase === 'assigning');

  return useMemo(() => {
    if (!bindings?.core) return [];
    const { core, slots } = bindings;
    const family = deviceFamilyOf(slots, declaredDeviceFamily());

    const rows = assigning ? assigningRows(words) : browsingRows(heldActions(cursorActions, canConfirm), words);

    return rows.map((row) => {
      const held = row.verbs.map((verb) => core[verb]);
      const glyphs = dedupe(held.map((b) => glyphForBinding(b, glyphPack, family, packs)).filter((g): g is GlyphSource => Boolean(g)));
      const fallback = row.text ?? held.map(textFor).find((text) => text.length > 0) ?? '';
      return { id: row.id, glyphs, fallback, verb: row.verb };
    }).filter((entry) => entry.glyphs.length > 0 || entry.fallback.length > 0);
  }, [assigning, bindings, glyphPack, canConfirm, cursorActions, packs, words]);
};

export { useLegendEntries };
