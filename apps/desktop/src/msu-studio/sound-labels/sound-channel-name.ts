/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SoundChannel } from '@rotp/game-data';

const soundChannelName = (t: I18n['t'], channel: SoundChannel): string => t(`msu-studio:sound.channel.name.${channel}`);

export { soundChannelName };
