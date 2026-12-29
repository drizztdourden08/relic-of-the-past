/* @layer shared-hud @kind constants */
import type { HudNoticeKind, HudNoticeTone } from '../types/hud-notices';

const NOTICE_KIND_CODES: Readonly<Record<HudNoticeKind, number>> = { item: 1, check: 2, connection: 3, place: 4 };

const NOTICE_TONE_CODES: Readonly<Record<HudNoticeTone, number>> = { plain: 0, good: 1, warning: 2, bad: 3 };

const NOTICE_TEXT_MARKS = ['title', 'detail'] as const;

const NOTICE_PICTURE_MARK = '{picture}';

const TRIM_MARK = '...';

const HEAD_AND_REST = /^(.+?)(?:\s?:\s+|：| - )(.+)$/;

const WHOLE_UP_TO = 1.6;

const NOTICE_SCREEN_ID = 'notice-screen';

export {
  HEAD_AND_REST, NOTICE_KIND_CODES, NOTICE_PICTURE_MARK, NOTICE_SCREEN_ID, NOTICE_TEXT_MARKS, NOTICE_TONE_CODES, TRIM_MARK,
  WHOLE_UP_TO,
};
