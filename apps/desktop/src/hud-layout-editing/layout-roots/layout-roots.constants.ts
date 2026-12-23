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
];

const PAGES_PATH: RootPath = ['menu', 'pages'];
const PAGE_LABEL: MessageKey = 'hud-editor:root.page';

export { PAGES_PATH, PAGE_LABEL, ROOT_SLOTS, ROOT_SUFFIX, SCREEN_KEY };
