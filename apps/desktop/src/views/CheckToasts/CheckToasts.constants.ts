/* @layer renderer-components @kind constants */
import type { NoticeKind } from '@drizztdourden08/brock-randomizer/archipelago';
import type { HudNoticeKind, HudNoticeTone } from '@rotp/hud';
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const TOAST_DURATION_MS = 5000;

const MAX_BURST = 6;
const MAX_VISIBLE = 2;
const MAX_WAITING = 12;
const MOMENT_MS = 2500;
const COMPACT_HEIGHT = 600;
const SEEN_MS = 1500;
const RECEIPT_WINDOW_MS = 3000;
const LOAD_QUIET_MS = 5000;
const MAX_PARTNER_ITEMS = 6;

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

const NEUTRAL_LINE_OF: Readonly<Partial<Record<NoticeKind, MessageKey>>> = {
  connection: 'views-game-layer:streamer.connection',
  chat: 'views-game-layer:streamer.chat',
  deathLink: 'views-game-layer:streamer.death',
};

export {
  COMPACT_HEIGHT, LOAD_QUIET_MS, MAX_BURST, MAX_PARTNER_ITEMS, MAX_VISIBLE, MAX_WAITING, MOMENT_MS, NEUTRAL_LINE_OF, NOTICE_KIND_OF, NOTICE_TONE_OF, RECEIPT_WINDOW_MS,
  SEEN_MS, TOAST_DURATION_MS,
};
