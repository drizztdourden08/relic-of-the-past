/* @layer renderer-hud @kind constants */
import type { FileSelectPictureKind, NameCellKind } from '@rotp/game-core';
import type { FilePictures } from './file-select.type';

const MODULE = { files: 1, copy: 2, erase: 3, name: 4, startFrom: 27 } as const;

const READY_AT = { files: 5, copyFrom: 3, copyTo: 4, copyQuestion: 5, eraseFrom: 3, eraseQuestion: 4, name: 3 } as const;

const GRID_START = 26;
const PAGE_ROWS = 4;
const GAP_WIDTH = 1;
const SPACE_WIDTH = 0.5;

const NOTHING: readonly NameCellKind[] = ['none'];
const SPACES: readonly NameCellKind[] = ['none', 'blank'];

const LETTER_KIND: Readonly<Record<NameCellKind, number>> = { letter: 0, back: 1, forward: 2, end: 3, blank: 4, none: 5 };

const FILE_KINDS: readonly FileSelectPictureKind[] = ['file-1', 'file-2', 'file-3'];

const PICTURE_SETTLES = 6;

const NO_PICTURES: FilePictures = { files: ['', '', ''], fairyUp: '', fairyDown: '' };

const START_PLACES: readonly string[] = ['house', 'sanctuary', 'mountain'];

export {
  FILE_KINDS, GAP_WIDTH, GRID_START, LETTER_KIND, MODULE, NOTHING, NO_PICTURES, PAGE_ROWS, PICTURE_SETTLES, READY_AT, SPACES,
  SPACE_WIDTH, START_PLACES,
};
