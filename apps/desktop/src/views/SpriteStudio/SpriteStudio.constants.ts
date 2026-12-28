/* @layer renderer-components @kind constants */
import type { EntryTab, ShowFilter, StudioEntryKind } from './SpriteStudio.type';

const ENTRY_TABS: readonly EntryTab[] = ['all', 'characters', 'bosses', 'items', 'icons', 'buildings'];

const SHOW_FILTERS: readonly ShowFilter[] = ['all', 'replaced', 'game'];

const TAB_KINDS: Readonly<Record<EntryTab, StudioEntryKind | null>> = {
  all: null,
  characters: 'character',
  bosses: 'boss',
  items: 'item',
  icons: 'icon',
  buildings: 'building',
};

const LIST_PANEL_WIDTH = 288;
const DETAIL_PANEL_WIDTH = 384;
const POSE_PANEL_WIDTH = 224;
const COLOR_PANEL_WIDTH = 320;
const CARD_MIN_WIDTH = 192;
const DEFAULT_ZOOM = 24;
const SHEET_ZOOM = 12;
const ZOOM_STEPS: readonly number[] = [8, 12, 16, 24, 32];
const GAME_FRAME_MS = 1000 / 60;
const FALLBACK_STEP_FRAMES = 12;
const FIRST_COLOR = 1;
const PICTURE_MODES = ['picture', 'sheet', 'side'] as const;
const UNDER_MODES = ['none', 'previous', 'game'] as const;
const STUDIO_TOOLS = ['pencil', 'fill', 'pick', 'select', 'mirror', 'erase'] as const;
const CLOCK_SPEEDS = ['game', 'half'] as const;
const COLOR_SOURCES = ['pack', 'game'] as const;

export {
  CARD_MIN_WIDTH, CLOCK_SPEEDS, COLOR_PANEL_WIDTH, COLOR_SOURCES, DEFAULT_ZOOM, DETAIL_PANEL_WIDTH, ENTRY_TABS, FALLBACK_STEP_FRAMES, FIRST_COLOR,
  GAME_FRAME_MS, LIST_PANEL_WIDTH, PICTURE_MODES, POSE_PANEL_WIDTH, SHEET_ZOOM, SHOW_FILTERS, STUDIO_TOOLS, TAB_KINDS, UNDER_MODES,
  ZOOM_STEPS,
};
