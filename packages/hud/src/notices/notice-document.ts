/* @layer shared-hud @kind logic */
import { bindNotice } from './bind-notice';
import { NOTICE_SCREEN_ID } from './notices.constants';
import type { HudLayout } from '../types/hud-layout';
import type { HudNoticeValues, HudNotices } from '../types/hud-notices';

const noticeDocument = (notices: HudNotices, values: HudNoticeValues): HudLayout => ({
  id: NOTICE_SCREEN_ID,
  name: NOTICE_SCREEN_ID,
  builtIn: true,
  screen: {
    kind: 'container',
    id: NOTICE_SCREEN_ID,
    layout: 'grid',
    columns: ['auto'],
    rows: ['auto'],
    justifyItems: 'start',
    alignItems: 'start',
    children: [bindNotice(notices.node, values)],
  },
});

export { noticeDocument };
