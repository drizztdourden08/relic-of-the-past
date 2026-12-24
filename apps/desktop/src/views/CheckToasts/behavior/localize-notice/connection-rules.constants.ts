/* @layer renderer-components @kind constants */
import { noticeRule } from './notice-rule';
import type { NoticeRule } from './localize-notice.type';

const CONNECTION_RULES: readonly NoticeRule[] = [
  noticeRule('Reconnected to the room', 'randomizer:notice.connection.reconnected'),
  noticeRule('Connected to the room as {player}', 'randomizer:notice.connection.connected'),
  noticeRule('Connection lost, reconnecting', 'randomizer:notice.connection.lost'),
  noticeRule('Could not reach the server, retrying', 'randomizer:notice.connection.retrying'),
  noticeRule('Connection ended', 'randomizer:notice.connection.ended'),
  noticeRule('Session closed', 'randomizer:notice.connection.closed'),
  noticeRule('This room has no {game} player named {name}.', 'randomizer:notice.refused.other-game'),
  noticeRule('No player named {name} in this room.', 'randomizer:notice.refused.no-player'),
  noticeRule('The server needs a newer client.', 'randomizer:notice.refused.old-client'),
  noticeRule('Wrong room password.', 'randomizer:notice.refused.password'),
  noticeRule('The server refused this client\'s settings.', 'randomizer:notice.refused.settings'),
  noticeRule('The server refused the connection ({code}).', 'randomizer:notice.refused.code'),
  noticeRule('The server refused the connection.', 'randomizer:notice.refused.plain'),
  noticeRule('Session refused: the server would not say what the locations hold', 'randomizer:notice.refused.no-scouts'),
  noticeRule('Session refused: the slot data is missing or not this world\'s shape', 'randomizer:notice.refused.slot-data'),
  noticeRule('This save belongs to another Archipelago room', 'randomizer:notice.refused.other-room'),
  noticeRule('Server data package has no entry for {game}', 'randomizer:notice.refused.no-data-package'),
  noticeRule(
    'World package version {world} does not match this app ({app}). Regenerate the game with the package this app saves.',
    'randomizer:notice.refused.world-version',
  ),
  noticeRule('{count} connection changes', 'randomizer:notice.many.connections'),
];

export { CONNECTION_RULES };
