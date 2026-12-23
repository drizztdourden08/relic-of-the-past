/* @layer renderer-components @kind constants */
import type { NoticeKind } from '@drizztdourden08/brock-randomizer/archipelago';
import type { HudNoticeKind, HudNoticeTone } from '@rotp/hud';

const TOAST_DURATION_MS = 5000;

const MAX_BURST = 6;
const MAX_VISIBLE = 5;
const RECEIPT_WINDOW_MS = 3000;
const LOAD_QUIET_MS = 5000;

const NOTICE_KIND_OF: Readonly<Record<NoticeKind, HudNoticeKind>> = {
  itemReceived: 'item',
  itemSent: 'item',
  ownCheck: 'check',
  otherCheck: 'check',
  hintOwn: 'item',
  hintOther: 'item',
  connection: 'connection',
  join: 'connection',
  goal: 'connection',
  release: 'connection',
  deathLink: 'connection',
  chat: 'connection',
};

const NOTICE_TONE_OF: Readonly<Partial<Record<NoticeKind, HudNoticeTone>>> = {
  itemReceived: 'good',
  ownCheck: 'good',
  goal: 'good',
  release: 'warning',
  deathLink: 'bad',
};

export {
  LOAD_QUIET_MS, MAX_BURST, MAX_VISIBLE, NOTICE_KIND_OF, NOTICE_TONE_OF, RECEIPT_WINDOW_MS, TOAST_DURATION_MS,
};
