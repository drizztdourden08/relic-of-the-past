/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { RootPath, RootSlot } from './layout-roots.type';

const SCREEN_KEY = 'screen';
const ROOT_SUFFIX = '.root';

const ROOT_SLOTS: readonly RootSlot[] = [
  { path: [SCREEN_KEY], label: 'hud-editor:root.screen' },
  { path: ['notices', 'node'], label: 'hud-editor:root.notices' },
  { path: ['streamer'], label: 'hud-editor:root.streamer' },
  { path: ['menu', 'shell'], label: 'hud-editor:root.menu-shell' },
  { path: ['quick', 'root'], label: 'hud-editor:root.quick' },
  { path: ['files', 'shell'], label: 'hud-editor:root.files' },
];

const PAGES_PATH: RootPath = ['menu', 'pages'];
const FILES_PAGES_PATH: RootPath = ['files', 'pages'];
const PAGE_LABEL: MessageKey = 'hud-editor:root.page';

const PANELS_PATH: RootPath = ['menu', 'panels'];
const PANEL_LABEL: MessageKey = 'hud-editor:root.panel';

const PARTS_SLOT = 'parts';
const PART_NODE_SLOT = 'node';
const PART_LABEL: MessageKey = 'hud-editor:root.part';
const PART_FRAME_ID = '@part';
const PAGE_FRAME_ID = '@page';
const PART_GROUP_ID = 'group';

export {
  FILES_PAGES_PATH, PAGES_PATH, PAGE_FRAME_ID, PAGE_LABEL, PANELS_PATH, PANEL_LABEL, PARTS_SLOT, PART_FRAME_ID, PART_GROUP_ID, PART_LABEL, PART_NODE_SLOT,
  ROOT_SLOTS, ROOT_SUFFIX, SCREEN_KEY,
};
