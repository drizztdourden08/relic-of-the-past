/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { readLength } from './read-length';
import { releaseVoices } from './release-voices';
import { SONG_COMMANDS } from './song-commands.constants';
import { COMMAND_END, COMMAND_REST, NOTE_WITH_LENGTH, SONG_TRACKS } from './tone-source.constants';
import type { SongState, ToneVoice } from './tone-source.type';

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

const readToneVoices = (rom: GbaRomReader, song: number): ToneVoice[] => {
  let address = SONG_TRACKS + rom.romWord(SONG_TRACKS + song * 2);
  const state: SongState = {
    next: () => rom.romByte(address++),
    voices: [], frame: 0, program: 0, tied: false, length: 0, velocity: 0, rest: 0, slide: null,
  };
  for (let command = state.next(); command !== COMMAND_END; command = state.next()) {
    const run = SONG_COMMANDS[command];
    if (run) run(state);
    else if (command < COMMAND_REST) playNote(state, command);
    else throw new Error(`Unknown song command 0x${command.toString(16)} in song ${song}`);
  }
  releaseVoices(state);
  return state.voices;
};

export { readToneVoices };
