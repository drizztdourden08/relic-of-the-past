/* @layer renderer-hud @kind types */
import type { FileSelectLook } from '@rotp/features';
import type { FileSelectFrame, NameGrid } from '@rotp/game-core';
import type { HudMenuEntry } from '@rotp/hud';
import type { KeyboardState } from './name-keyboard';

type FilesPageId = 'files' | 'copy-from' | 'copy-to' | 'copy-question' | 'erase-from' | 'erase-question' | 'name' | 'keyboard' | 'start-from'
  | 'new-game' | 'new-game-refused';

type DrawnLook = Exclude<FileSelectLook, 'match' | 'original' | 'original-ja'>;

interface FilePictures {
  files: readonly string[];
  fairyUp: string;
  fairyDown: string;
  runs: readonly (readonly string[])[];
}

interface TakenPictures { pictures: FilePictures; revision: number }

interface PictureTaker { read: (frame: FileSelectFrame) => TakenPictures }

interface FilesView {
  page: FilesPageId;
  frame: FileSelectFrame;
  grid: NameGrid | null;
  pictures: FilePictures;
  language: string | null;
  runStep?: number;
  keyboard?: KeyboardState;
}

interface LetterCell {
  kind: number;
  word: number;
  row: number;
  column: number;
  x: number;
  y: number;
  wide: number;
  isHere: boolean;
}

interface PictureCut { x: number; y: number; w: number; h: number; keepsBlack: boolean }

interface LetterColumn { column: number; x: number; wide: number }

interface NameLists { letters: HudMenuEntry[]; boxes: HudMenuEntry[]; numbers: Record<string, number> }

interface LetterPage {
  cells: readonly LetterCell[];
  wide: number;
  tall: number;
  page: number;
  pages: number;
}

export type {
  DrawnLook, FilePictures, FilesPageId, FilesView, LetterCell, LetterColumn, LetterPage, NameLists, PictureCut, PictureTaker,
  TakenPictures,
};
