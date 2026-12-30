/* @layer shared-hud @kind constants */
import type { HudListName } from '../types/hud-interact';
import type { HudNoticeKind, HudNoticeTone } from '../types/hud-notices';

const REACHED_LISTS = ['items', 'bottles', 'medallions'] as const satisfies readonly HudListName[];
const IN_TOOLS: ReadonlySet<HudListName> = new Set<HudListName>(['items', 'medallions']);

const NOTICE_KINDS: readonly HudNoticeKind[] = ['item', 'check', 'connection', 'place'];
const NOTICE_TONES: readonly HudNoticeTone[] = ['plain', 'good', 'warning', 'bad'];
const SAMPLE_TITLE = 'notice-title-sample';

const NOTICES_SCREEN = 'notices.node';
const MENU_FRAME = 'menu.shell';
const MENU_PAGES = 'menu.pages';
const MENU_PANELS = 'menu.panels';
const FIRST_PAGE = `${MENU_PAGES}.0.root`;

const SCREEN_OF_FIELD: ReadonlyMap<string, string> = new Map([
  ['screen', 'screen'],
  ['notices', NOTICES_SCREEN],
  ['streamer', 'streamer'],
  ['menu', MENU_FRAME],
  ['quick', 'quick.root'],
  ['files', 'files.shell'],
]);

export {
  FIRST_PAGE, IN_TOOLS, MENU_FRAME, MENU_PAGES, MENU_PANELS, NOTICES_SCREEN, NOTICE_KINDS, NOTICE_TONES,
  REACHED_LISTS, SAMPLE_TITLE, SCREEN_OF_FIELD,
};
