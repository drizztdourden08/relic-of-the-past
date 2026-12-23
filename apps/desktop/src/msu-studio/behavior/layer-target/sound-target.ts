/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SoundChannel } from '@rotp/game-data';
import { layersOfSound, withSoundLayers } from '../sound-manifest';
import { soundPreviewKey } from '../preview-key';
import { soundTitle } from '../../sound-labels';
import type { LayerTarget } from './layer-target.type';

const soundTarget = (t: I18n['t'], channel: SoundChannel, soundId: number): LayerTarget => ({
  previewKey: soundPreviewKey(channel, soundId),
  label: soundTitle(t, channel, soundId),
  read: (manifest) => layersOfSound(manifest, channel, soundId),
  write: (base, layers) => withSoundLayers(base, channel, soundId, layers),
  oneShot: channel !== 'ambient',
});

export { soundTarget };
