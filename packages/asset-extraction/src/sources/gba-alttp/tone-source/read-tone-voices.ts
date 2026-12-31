/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { readLength } from './read-length';
import { releaseVoices } from './release-voices';
import { SONG_COMMANDS } from './song-commands.constants';
import { COMMAND_END, COMMAND_REST, FULL_VOLUME, NOTE_WITH_LENGTH, SONG_TRACKS } from './tone-source.constants';
import type { SongState, ToneVoice } from './tone-source.type';

const playNote = (state: SongState, command: number): void => {
  if (command >= NOTE_WITH_LENGTH) {
    state.length = readLength(state);
    state.velocity = state.next();
  }
  const key = command % NOTE_WITH_LENGTH;
  const slide = state.slide && { fromKey: state.slide.key, frames: (state.length * state.slide.share) >> 8 };
  const velocity = (state.velocity * state.volume) / FULL_VOLUME;
  const note = { frame: state.frame, key, velocity, slide };
  if (state.slide) state.slide = state.slide.isOnce ? null : { ...state.slide, key };
  const held = state.voices.at(-1);
  if (state.tied && held && held.releaseFrame > state.frame) held.notes.push(note);
  else {
    const releaseFrame = state.tied ? Infinity : state.frame + state.length;
    state.voices.push({ bank: state.bank, program: state.program, notes: [note], releaseFrame });
  }
  state.frame += state.length;
};

const readTrack = (rom: GbaRomReader, song: number, offset: number, parent: Partial<SongState>): ToneVoice[] => {
  let address = SONG_TRACKS + offset;
  const started: ToneVoice[] = [];
  const state: SongState = {
    next: () => rom.romByte(address++),
    frame: 0, bank: 0, program: 0, volume: FULL_VOLUME, ...parent,
    voices: [], tied: false, length: 0, velocity: 0, rest: 0, slide: null,
    startTrack: at => {
      const { frame, bank, program, volume } = state;
      started.push(...readTrack(rom, song, at, { frame, bank, program, volume }));
    },
  };
  for (let command = state.next(); command !== COMMAND_END; command = state.next()) {
    const run = SONG_COMMANDS[command];
    if (run) run(state);
    else if (command < COMMAND_REST) playNote(state, command);
    else throw new Error(`Unknown song command 0x${command.toString(16)} in song ${song}`);
  }
  releaseVoices(state);
  return [...state.voices, ...started];
};

const readToneVoices = (rom: GbaRomReader, song: number): ToneVoice[] =>
  readTrack(rom, song, rom.romWord(SONG_TRACKS + song * 2), {});

export { readToneVoices };
