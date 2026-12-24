/* @layer renderer-components @kind constants */
import { noticeRule } from './notice-rule';
import type { NoticeRule } from './localize-notice.type';

const DEATH_LINK_RULES: readonly NoticeRule[] = [
  noticeRule('Your death was sent to the room.', 'randomizer:notice.death.sent'),
  noticeRule('{player} died, and took you along.', 'randomizer:notice.death.took-you'),
  noticeRule('{player} died (already down)', 'randomizer:notice.death.while-down'),
  noticeRule('{player} died: {cause} (already down)', 'randomizer:notice.death.cause-while-down'),
  noticeRule('{player} died: {cause}', 'randomizer:notice.death.cause'),
  noticeRule('{player}{cause} (already down)', 'randomizer:notice.death.told-while-down'),
  noticeRule('{count} deaths', 'randomizer:notice.many.deaths'),
];

export { DEATH_LINK_RULES };
