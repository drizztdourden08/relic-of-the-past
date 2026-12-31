/* @layer shared-asset-extraction @kind constants */
import { readLength } from './read-length';
import { setTie } from './set-tie';
import {
  COMMAND_BANK, COMMAND_PROGRAM, COMMAND_REST, COMMAND_REST_LENGTH, COMMAND_SLIDE_FROM_LAST, COMMAND_SLIDE_OFF,
  COMMAND_SLIDE_ONCE, COMMAND_TIE_OFF, COMMAND_TIE_ON, COMMAND_TRACK, COMMAND_VOLUME,
} from './tone-source.constants';
import type { SongState } from './tone-source.type';

const SONG_COMMANDS: Readonly<Record<number, (state: SongState) => void>> = {
  [COMMAND_REST]: state => { state.frame += state.rest; },
  [COMMAND_REST_LENGTH]: state => {
    state.rest = readLength(state);
    state.frame += state.rest;
  },
  [COMMAND_BANK]: state => {
    state.bank = state.next();
    state.program = 0;
  },
  [COMMAND_PROGRAM]: state => { state.program = state.next(); },
  [COMMAND_TIE_ON]: state => setTie(state, true),
  [COMMAND_TIE_OFF]: state => setTie(state, false),
  [COMMAND_SLIDE_ONCE]: state => { state.slide = { key: state.next(), share: state.next(), isOnce: true }; },
  [COMMAND_SLIDE_FROM_LAST]: state => { state.slide = { key: state.next(), share: state.next(), isOnce: false }; },
  [COMMAND_SLIDE_OFF]: state => { state.slide = null; },
  [COMMAND_VOLUME]: state => { state.volume = state.next(); },
  [COMMAND_TRACK]: state => {
    state.next();
    const low = state.next();
    state.startTrack(low | (state.next() << 8));
  },
};

export { SONG_COMMANDS };
