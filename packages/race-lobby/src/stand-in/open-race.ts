/* @layer packages @kind logic */
import { PLAY_PROTOCOL_VERSION, PROTOCOL_NAME, validateMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyOpen } from '@drizztdourden08/archipelia-lobby-protocol';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { RaceOpenConfig, RaceOpenResult } from '../port/race-lobby-port.type';
import { readMessage } from './read-message';
import { OPEN_WAIT_MS } from './stand-in.constants';
import type { OpenWire } from './stand-in.type';

const requestOf = ({ name, play, room, builds, setup, password }: RaceOpenConfig): LobbyOpen => ({
  type: 'lobby.open',
  seq: 1,
  protocol: { name: PROTOCOL_NAME, versions: [PLAY_PROTOCOL_VERSION] },
  lobby: { name, play, room, ...(builds === undefined ? {} : { builds }) },
  setup,
  access: password === undefined ? {} : { password },
});

const unreachable = (): RaceOpenResult =>
  ({ ok: false, failure: { code: 'connection-failed', message: msg('race-lobby:failure.connection-failed') } });

const answerOf = (text: string): RaceOpenResult | null => {
  const message = readMessage(text);
  if (message?.type === 'lobby.open.reply') return { ok: true, lobby: message.lobby };
  return message?.type === 'error' ? { ok: false, failure: { code: message.code, message: message.message } } : null;
};

const openRace = (openWire: OpenWire) => (config: RaceOpenConfig): Promise<RaceOpenResult> => new Promise((resolve) => {
  const request = requestOf(config);
  const problem = validateMessage('c2s', request, PLAY_PROTOCOL_VERSION)[0];
  if (problem !== undefined) {
    resolve({ ok: false, failure: { code: 'bad-message', message: problem.message } });
    return;
  }
  const wire = openWire(config.server, {
    onOpen: () => wire.send(JSON.stringify(request)),
    onText: (text) => {
      const answer = answerOf(text);
      if (answer !== null) finish(answer);
    },
    onClose: () => finish(unreachable()),
  });
  const timer = setTimeout(() => finish(unreachable()), OPEN_WAIT_MS);
  const finish = (result: RaceOpenResult): void => {
    clearTimeout(timer);
    resolve(result);
    wire.close();
  };
});

export { openRace };
