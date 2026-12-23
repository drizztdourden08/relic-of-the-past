/* @layer renderer-components @kind constants */
import type { FitResult, FitStatus, NameCategory } from '@rotp/languages';
import type { NameFitTone } from '@rotp/design/packs';

const FIT_DEBOUNCE_MS = 600;
const PREVIEW_LINE_CAP = 50;
const ISSUE_ROW_CAP = 300;
const CONTEXT_GLYPHS = 16;
const ALL_CATEGORIES = 'all';
const NEW_KEY_PATTERN = /^[a-z][a-z0-9-]*$/;

const NO_FITS: FitResult[] = [];
const NO_LINES: number[] = [];

const CATEGORIES: readonly NameCategory[] = ['character', 'item', 'place', 'creature', 'term', 'custom'];

const FIT_TONES: Record<FitStatus, NameFitTone> = {
  fits: 'success',
  rewrapped: 'info',
  'too-long': 'danger',
  'bad-glyph': 'danger',
};

export {
  ALL_CATEGORIES, CATEGORIES, CONTEXT_GLYPHS, FIT_DEBOUNCE_MS, FIT_TONES, ISSUE_ROW_CAP,
  NEW_KEY_PATTERN, NO_FITS, NO_LINES, PREVIEW_LINE_CAP,
};
