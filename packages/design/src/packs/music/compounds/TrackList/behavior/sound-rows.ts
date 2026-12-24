/* @layer renderer-components @kind logic */
import type { MsuPackManifest, SoundChannel } from '@rotp/game-data';
import { soundHexId } from '../../../behavior/sound-names/index';
import type { SlotRow } from '../TrackList.type';
import { filesOf } from './files-of';
import { soundsOf } from './sounds-of';

const soundRows = (manifest: MsuPackManifest, names: Record<SoundChannel, string>): SlotRow[] =>
  soundsOf(manifest).map(({ channel, sound }) => ({
    key: `${channel}-${sound.soundId}`,
    number: soundHexId(sound.soundId),
    title: names[channel],
    layerCount: sound.layers.length,
    files: filesOf(sound.layers),
  }));

export { soundRows };
