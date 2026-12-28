/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import type { ToneVoice } from './tone-source.type';
import {
  COMMAND_END, COMMAND_PROGRAM, COMMAND_REST, COMMAND_REST_LENGTH, COMMAND_SLIDE_FROM_LAST, COMMAND_SLIDE_OFF,
  COMMAND_TIE_OFF, COMMAND_TIE_ON, NOTE_WITH_LENGTH, SONG_TRACKS,
} from './tone-source.constants';

type SongState = {
  next: () => number;
  voices: ToneVoice[];
  frame: number;
  program: number;
  tied: boolean;
  length: number;
  velocity: number;
  rest: number;
  slide: { key: number; share: number } | null;
};

const readLength = (state: SongState): number => {
  const first = state.next();
  return first & 0x80 ? ((first & 0x7f) << 8) | state.next() : first;
};

const releaseVoices = (state: SongState): void => {
  for (const voice of state.voices) voice.releaseFrame = Math.min(voice.releaseFrame, state.frame);
};

const playNote = (state: SongState, command: number): void => {
  if (command >= NOTE_WITH_LENGTH) {
    state.length = readLength(state);
    state.velocity = state.next();
  }
  const key = command % NOTE_WITH_LENGTH;
  const slide = state.slide && { fromKey: state.slide.key, frames: (state.length * state.slide.share) >> 8 };
  const note = { frame: state.frame, key, velocity: state.velocity, slide };
  if (state.slide) state.slide.key = key;
  const held = state.voices.at(-1);
  if (state.tied && held && held.releaseFrame > state.frame) held.notes.push(note);
  else {
    const releaseFrame = state.tied ? Infinity : state.frame + state.length;
    state.voices.push({ program: state.program, notes: [note], releaseFrame });
  }
  state.frame += state.length;
};

const setTie = (state: SongState, tied: boolean): void => {
  releaseVoices(state);
  state.tied = tied;
};

const COMMANDS: Record<number, (state: SongState) => void> = {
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

const readToneVoices = (rom: GbaRomReader, song: number): ToneVoice[] => {
  let address = SONG_TRACKS + rom.romWord(SONG_TRACKS + song * 2);
  const state: SongState = {
    next: () => rom.romByte(address++),
    voices: [], frame: 0, program: 0, tied: false, length: 0, velocity: 0, rest: 0, slide: null,
  };
  for (let command = state.next(); command !== COMMAND_END; command = state.next()) {
    const run = COMMANDS[command];
    if (run) run(state);
    else if (command < COMMAND_REST) playNote(state, command);
    else throw new Error(`Unknown song command 0x${command.toString(16)} in song ${song}`);
  }
  releaseVoices(state);
  return state.voices;
};

export { readToneVoices };
