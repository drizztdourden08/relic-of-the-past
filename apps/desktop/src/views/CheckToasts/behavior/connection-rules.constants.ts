/* @layer renderer-components @kind constants */
import { PALACE_OFF_MESSAGE } from '@app/randomizer/rotp-randomizer/rotp-ap-palace-refusal.constants';
import { noticeRule } from './notice-rule';
import type { NoticeRule } from './localize-notice.type';

const CONNECTION_RULES: readonly NoticeRule[] = [
  noticeRule('Reconnected to the room', 'randomizer-rotp:notice.connection.reconnected'),
  noticeRule('Connected to the room as {player}', 'randomizer-rotp:notice.connection.connected'),
  noticeRule('Connection lost, reconnecting', 'randomizer-rotp:notice.connection.lost'),
  noticeRule('Could not reach the server, retrying', 'randomizer-rotp:notice.connection.retrying'),
  noticeRule('Connection ended', 'randomizer-rotp:notice.connection.ended'),
  noticeRule('Session closed', 'randomizer-rotp:notice.connection.closed'),
  noticeRule('This room has no {game} player named {name}.', 'randomizer-rotp:notice.refused.other-game'),
  noticeRule('No player named {name} in this room.', 'randomizer-rotp:notice.refused.no-player'),
  noticeRule('The server needs a newer client.', 'randomizer-rotp:notice.refused.old-client'),
  noticeRule('Wrong room password.', 'randomizer-rotp:notice.refused.password'),
  noticeRule('The server refused this client\'s settings.', 'randomizer-rotp:notice.refused.settings'),
  noticeRule('The server refused the connection ({code}).', 'randomizer-rotp:notice.refused.code'),
  noticeRule('The server refused the connection.', 'randomizer-rotp:notice.refused.plain'),
  noticeRule('Session refused: the server would not say what the locations hold', 'randomizer-rotp:notice.refused.no-scouts'),
  noticeRule('Session refused: the slot data is missing or not this world\'s shape', 'randomizer-rotp:notice.refused.slot-data'),
  noticeRule('This save belongs to another Archipelago room', 'randomizer-rotp:notice.refused.other-room'),
  noticeRule('Server data package has no entry for {game}', 'randomizer-rotp:notice.refused.no-data-package'),
  noticeRule(
    'World package version {world} does not match this app ({app}). Regenerate the game with the package this app saves.',
    'randomizer-rotp:notice.refused.world-version',
  ),
  noticeRule(PALACE_OFF_MESSAGE, 'randomizer-rotp:notice.refused.palace-off'),
  noticeRule('{count} connection changes', 'randomizer-rotp:notice.many.connections'),
];

export { CONNECTION_RULES };
