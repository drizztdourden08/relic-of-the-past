/* @layer shared-asset-extraction @kind logic */
import type { SongState } from './tone-source.type';

const releaseVoices = (state: SongState): void => {
  for (const voice of state.voices) voice.releaseFrame = Math.min(voice.releaseFrame, state.frame);
};

export { releaseVoices };
