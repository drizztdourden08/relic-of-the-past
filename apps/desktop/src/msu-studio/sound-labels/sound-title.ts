/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SoundChannel } from '@rotp/game-data';
import { soundHexId } from '@rotp/design/packs';
import { soundChannelName } from './sound-channel-name';

const soundTitle = (t: I18n['t'], channel: SoundChannel, soundId: number): string =>
  `${soundChannelName(t, channel)} ${soundHexId(soundId)}`;

export { soundTitle };
