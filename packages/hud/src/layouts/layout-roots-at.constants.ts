/* @layer shared-hud @kind constants */
import { validateMenu, validateQuick } from './validate-menu';
import { validateNotices } from './validate-notices';
import { validateStreamer } from './validate-streamer';

const OPTIONAL_ROOTS = {
  notices: validateNotices,
  streamer: validateStreamer,
  menu: validateMenu,
  quick: validateQuick,
} as const;

export { OPTIONAL_ROOTS };
