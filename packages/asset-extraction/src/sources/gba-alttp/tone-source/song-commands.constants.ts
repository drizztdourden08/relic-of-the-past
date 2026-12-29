/* @layer shared-asset-extraction @kind constants */
import { readLength } from './read-length';
import { setTie } from './set-tie';
import {
  COMMAND_PROGRAM, COMMAND_REST, COMMAND_REST_LENGTH, COMMAND_SLIDE_FROM_LAST, COMMAND_SLIDE_OFF, COMMAND_TIE_OFF,
  COMMAND_TIE_ON,
} from './tone-source.constants';
import type { SongState } from './tone-source.type';

const SONG_COMMANDS: Readonly<Record<number, (state: SongState) => void>> = {
  [COMMAND_REST]: state => { state.frame += state.rest; },
  [COMMAND_REST_LENGTH]: state => {
    state.rest = readLength(state);
    state.frame += state.rest;
  },
  [COMMAND_PROGRAM]: state => { state.program = state.next(); },
  [COMMAND_TIE_ON]: state => setTie(state, true),
  [COMMAND_TIE_OFF]: state => setTie(state, false),
  [COMMAND_SLIDE_FROM_LAST]: state => { state.slide = { key: state.next(), share: state.next() }; },
  [COMMAND_SLIDE_OFF]: state => { state.slide = null; },
};

export { SONG_COMMANDS };
