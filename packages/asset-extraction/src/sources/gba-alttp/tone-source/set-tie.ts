/* @layer shared-asset-extraction @kind logic */
import { releaseVoices } from './release-voices';
import type { SongState } from './tone-source.type';

const setTie = (state: SongState, tied: boolean): void => {
  releaseVoices(state);
  state.tied = tied;
};

export { setTie };
