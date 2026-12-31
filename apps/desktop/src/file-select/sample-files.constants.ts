/* @layer renderer-hud @kind constants */
import type { FileSelectFrame, SaveFileView } from '@rotp/game-core';
import type { FilePictures } from './file-select.type';

const SAMPLE_ROWS: readonly string[] = [
  'ABCDEFGHIJ  abcdefghij  01234', 'KLMNOPQRST  klmnopqrst  56789', 'UVWXYZ-.,   uvwxyz-.,   !?()', '     <>  EE      <>  EE <>  EE',
];

const NO_FILE: SaveFileView = { name: [], isUsed: false, hearts: 0, deaths: null, sword: 0, shield: 0, mail: 0, gloves: 0 };

const SAMPLE_NAMES: readonly string[] = ['Link', 'Aria'];
const SAMPLE_HEARTS: readonly number[] = [20, 3];

const SAMPLE_PICTURES: FilePictures = {
  files: ['art/game/file-1', 'art/game/file-2', 'art/game/file-3'], fairyUp: 'art/game/fairy-up', fairyDown: 'art/game/fairy-down', runs: [],
};

const SAMPLE_FRAME: Omit<FileSelectFrame, 'files'> = {
  module: 1, submodule: 5, brightness: 15, cursor: 0, source: 0, target: 2, lineFiles: [1, 2], erased: 0, gridColumn: 26, gridRow: 0,
  box: 0, named: 0, startPlaces: 3, asksSavedPlace: false, newGame: null, startChoice: 0, hasTileLetters: false,
};

const SAMPLE_LINES: Readonly<Record<string, number>> = { 'new-game': 2, 'new-game-refused': 1 };

const KEEP_CURSOR = 1;
const KEYBOARD_BOX = 4;

export { KEEP_CURSOR, KEYBOARD_BOX, NO_FILE, SAMPLE_FRAME, SAMPLE_HEARTS, SAMPLE_LINES, SAMPLE_NAMES, SAMPLE_PICTURES, SAMPLE_ROWS };
