/* @layer renderer-components @kind constants */
import type { GlyphModeEntry } from './GlyphContent.type';

const GLYPH_MODES: readonly GlyphModeEntry[] = [
  { value: 'position', label: { key: 'hud-editor:glyph-content.shows.control' }, start: { position: 'DPAD' } },
  { value: 'slot', label: { key: 'hud-editor:glyph-content.shows.slot' }, start: { slot: 1 } },
  { value: 'press', label: { key: 'hud-editor:glyph-content.shows.press' }, start: { press: 'confirm' } },
  { value: 'entry', label: { key: 'hud-editor:glyph-content.shows.entry' }, start: {} },
];

const NO_GLYPH = { position: undefined, slot: undefined, press: undefined, tap: undefined } as const;

export { GLYPH_MODES, NO_GLYPH };
