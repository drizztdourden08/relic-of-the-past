/* @layer shared-hud @kind constants */
import type { HudNoticeKind, HudNoticeTone } from '../types/hud-notices';

const NOTICE_KIND_CODES: Readonly<Record<HudNoticeKind, number>> = { item: 1, check: 2, connection: 3, place: 4 };

const NOTICE_TONE_CODES: Readonly<Record<HudNoticeTone, number>> = { plain: 0, good: 1, warning: 2, bad: 3 };

const NOTICE_TEXT_MARKS = ['title', 'detail'] as const;

const NOTICE_PICTURE_MARK = '{picture}';

const NOTICES_MISSING = 'notices-missing';

const TRIM_MARK = '...';

const NOTICE_SCREEN_ID = 'notice-screen';

export {
  NOTICES_MISSING, NOTICE_KIND_CODES, NOTICE_PICTURE_MARK, NOTICE_SCREEN_ID, NOTICE_TEXT_MARKS, NOTICE_TONE_CODES,
  TRIM_MARK,
};
