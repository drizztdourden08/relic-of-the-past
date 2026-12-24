/* @layer renderer-components @kind constants */
import type { NoticeKind } from '@drizztdourden08/brock-randomizer/archipelago';
import { CONNECTION_RULES } from './connection-rules.constants';
import { DEATH_LINK_RULES } from './death-link-rules.constants';
import { noticeRule } from './notice-rule';
import type { NoticeRule } from './localize-notice.type';

const HINT_RULES: readonly NoticeRule[] = [
  noticeRule('[Hint]: {player}\'s {item} is at {location} in {other}\'s World at {entrance}. ({status})', 'randomizer:notice.hint-entrance'),
  noticeRule('[Hint]: {player}\'s {item} is at {location} in {other}\'s World. ({status})', 'randomizer:notice.hint'),
  noticeRule('{count} hints', 'randomizer:notice.many.hints'),
];

const NOTICE_RULES: Readonly<Record<NoticeKind, readonly NoticeRule[]>> = {
  itemReceived: [
    noticeRule('Received {item} from {player}', 'randomizer:notice.item-received'),
    noticeRule('{count} items received from {player}', 'randomizer:notice.many.received-from'),
    noticeRule('{count} items received', 'randomizer:notice.many.received'),
  ],
  itemSent: [
    noticeRule('{item} sent to {player}', 'randomizer:notice.item-sent'),
    noticeRule('{count} items sent to {player}', 'randomizer:notice.many.sent-to'),
    noticeRule('{count} items sent', 'randomizer:notice.many.sent'),
  ],
  ownCheck: [
    noticeRule('You found your {item}', 'randomizer:notice.own-check'),
    noticeRule('{count} of your items found', 'randomizer:notice.many.own-checks'),
  ],
  otherCheck: [
    noticeRule('{player} found their {item}', 'randomizer:notice.other-found'),
    noticeRule('{player} sent {item} to {other}', 'randomizer:notice.other-sent'),
    noticeRule('{count} items found by other players', 'randomizer:notice.many.other-checks'),
  ],
  hintOwn: HINT_RULES,
  hintOther: HINT_RULES,
  connection: CONNECTION_RULES,
  join: [
    noticeRule('{player} joined, playing {game}', 'randomizer:notice.joined-playing'),
    noticeRule('{player} joined', 'randomizer:notice.joined'),
    noticeRule('{player} left', 'randomizer:notice.left'),
    noticeRule('{count} players joined or left', 'randomizer:notice.many.joins'),
  ],
  goal: [
    noticeRule('You completed your goal', 'randomizer:notice.own-goal'),
    noticeRule('{player} completed their goal', 'randomizer:notice.goal'),
    noticeRule('{count} goals completed', 'randomizer:notice.many.goals'),
  ],
  release: [
    noticeRule('{player} released their remaining items', 'randomizer:notice.released'),
    noticeRule('{player} collected their remaining items', 'randomizer:notice.collected'),
    noticeRule('{count} releases and collects', 'randomizer:notice.many.releases'),
  ],
  deathLink: DEATH_LINK_RULES,
  chat: [noticeRule('{count} chat messages', 'randomizer:notice.many.chats')],
};

export { NOTICE_RULES };
