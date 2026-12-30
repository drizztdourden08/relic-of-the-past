/* @layer renderer-components @kind constants */
import bellIcon from '@iconify-icons/lucide/bell';
import castIcon from '@iconify-icons/lucide/cast';
import fileIcon from '@iconify-icons/lucide/file';
import monitorIcon from '@iconify-icons/lucide/monitor';
import panelIcon from '@iconify-icons/lucide/panel-left';
import pauseIcon from '@iconify-icons/lucide/pause';
import saveIcon from '@iconify-icons/lucide/save';
import zapIcon from '@iconify-icons/lucide/zap';
import type { RootPath } from '../layout-roots';
import type { ScreenKind, ScreenSlot } from './layout-screens.type';

const FILES_SLOT: ScreenSlot = 'files';
const PLAY_ICON = monitorIcon;
const PAGE_ICON = fileIcon;
const PANEL_ICON = panelIcon;

const PAGES_PATH: RootPath = ['menu', 'pages'];

const SCREEN_KINDS: readonly ScreenKind[] = [
  { slot: 'notices', key: 'notices.node', label: 'hud-editor:root.notices', hint: 'hud-editor:screens.hint.notices', icon: bellIcon },
  { slot: 'streamer', key: 'streamer', label: 'hud-editor:root.streamer', hint: 'hud-editor:screens.hint.streamer', icon: castIcon },
  { slot: 'quick', key: 'quick.root', label: 'hud-editor:root.quick', hint: 'hud-editor:screens.hint.quick', icon: zapIcon },
  { slot: 'menu', key: 'menu.shell', label: 'hud-editor:root.menu-shell', hint: 'hud-editor:screens.hint.menu', icon: pauseIcon },
  { slot: 'files', key: 'files.shell', label: 'hud-editor:root.files', hint: 'hud-editor:screens.hint.files', icon: saveIcon },
];

export { FILES_SLOT, PAGES_PATH, PAGE_ICON, PANEL_ICON, PLAY_ICON, SCREEN_KINDS };
