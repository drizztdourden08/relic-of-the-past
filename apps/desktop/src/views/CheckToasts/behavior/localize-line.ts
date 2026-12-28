/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { NoticeText } from '@drizztdourden08/brock-randomizer/archipelago';
import { HIDDEN_NOTICE_KEYS, NOTICE_KEYS } from './notice-keys.constants';
import { recordedValues } from './recorded-values';

const translated = (message: Message): Message => ({ ...message, key: NOTICE_KEYS[message.key] ?? message.key });

const localizeLine = ({ message, tones = {}, nested = {} }: NoticeText, streaming: boolean): NoticeText => {
  const secrets = streaming ? Object.keys(tones).filter((name) => tones[name] === 'player' && nested[name] === undefined) : [];
  const { key } = translated(message);
  return {
    message: { key: (secrets.length > 0 ? HIDDEN_NOTICE_KEYS[message.key] : undefined) ?? key, values: recordedValues(message) },
    tones,
    nested: {
      ...Object.fromEntries(Object.entries(nested).map(([name, value]) => [name, translated(value)])),
      ...Object.fromEntries(secrets.map((name) => [name, msg('views-game-layer:streamer.hidden')])),
    },
  };
};

export { localizeLine };
