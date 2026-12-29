/* @layer renderer-components @kind constants */
import type { NoticeKind } from '@drizztdourden08/brock-randomizer/archipelago';
import { CONNECTION_RULES } from './connection-rules.constants';
import { DEATH_LINK_RULES } from './death-link-rules.constants';
import { noticeRule } from './notice-rule';
import type { NoticeRule } from './localize-notice.type';

const HINT_RULES: readonly NoticeRule[] = [
  noticeRule('[Hint]: {player}\'s {item} is at {location} in {other}\'s World at {entrance}. ({status})', 'randomizer-rotp:notice.hint-entrance'),
  noticeRule('[Hint]: {player}\'s {item} is at {location} in {other}\'s World. ({status})', 'randomizer-rotp:notice.hint'),
  noticeRule('{count} hints', 'randomizer-rotp:notice.many.hints'),
];

const NOTICE_RULES: Readonly<Record<NoticeKind, readonly NoticeRule[]>> = {
  itemReceived: [
    noticeRule('Received {item} from the server', 'randomizer-rotp:notice.item-received-server'),
    noticeRule('Received {item} from {player}', 'randomizer-rotp:notice.item-received'),
    noticeRule('{count} items received from {player}', 'randomizer-rotp:notice.many.received-from'),
    noticeRule('{count} items received', 'randomizer-rotp:notice.many.received'),
  ],
  itemSent: [
    noticeRule('{item} sent to {player}', 'randomizer-rotp:notice.item-sent'),
    noticeRule('{count} items sent to {player}', 'randomizer-rotp:notice.many.sent-to'),
    noticeRule('{count} items sent', 'randomizer-rotp:notice.many.sent'),
  ],
  ownCheck: [
    noticeRule('You found your {item}', 'randomizer-rotp:notice.own-check'),
    noticeRule('{count} of your items found', 'randomizer-rotp:notice.many.own-checks'),
  ],
  otherCheck: [
    noticeRule('{player} found their {item}', 'randomizer-rotp:notice.other-found'),
    noticeRule('{player} sent {item} to {other}', 'randomizer-rotp:notice.other-sent'),
    noticeRule('{count} items found by other players', 'randomizer-rotp:notice.many.other-checks'),
  ],
  hintOwn: HINT_RULES,
  hintOther: HINT_RULES,
  connection: CONNECTION_RULES,
  join: [
    noticeRule('{player} joined, playing {game}', 'randomizer-rotp:notice.joined-playing'),
    noticeRule('{player} joined', 'randomizer-rotp:notice.joined'),
    noticeRule('{player} left', 'randomizer-rotp:notice.left'),
    noticeRule('{count} players joined or left', 'randomizer-rotp:notice.many.joins'),
  ],
  goal: [
    noticeRule('You completed your goal', 'randomizer-rotp:notice.own-goal'),
    noticeRule('{player} completed their goal', 'randomizer-rotp:notice.goal'),
    noticeRule('{count} goals completed', 'randomizer-rotp:notice.many.goals'),
  ],
  release: [
    noticeRule('{player} released their remaining items', 'randomizer-rotp:notice.released'),
    noticeRule('{player} collected their remaining items', 'randomizer-rotp:notice.collected'),
    noticeRule('{count} releases and collects', 'randomizer-rotp:notice.many.releases'),
  ],
  deathLink: DEATH_LINK_RULES,
  chat: [noticeRule('{count} chat messages', 'randomizer-rotp:notice.many.chats')],
};

export { NOTICE_RULES };
