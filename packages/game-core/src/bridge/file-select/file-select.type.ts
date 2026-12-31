/* @layer bridge-wasm @kind types */
interface SaveFileView {
  name: readonly number[];
  isUsed: boolean;
  hearts: number;
  deaths: number | null;
  sword: number;
  shield: number;
  mail: number;
  gloves: number;
}

type NewGamePage = 'question' | 'refused';

interface FileSelectFrame {
  module: number;
  submodule: number;
  brightness: number;
  cursor: number;
  source: number;
  target: number;
  lineFiles: readonly number[];
  erased: number;
  gridColumn: number;
  gridRow: number;
  box: number;
  named: number;
  startPlaces: number;
  asksSavedPlace: boolean;
  newGame: NewGamePage | null;
  startChoice: number;
  hasTileLetters: boolean;
  files: readonly SaveFileView[];
}

type NameCellKind = 'none' | 'back' | 'forward' | 'end' | 'blank' | 'letter';

interface NameCell { kind: NameCellKind; word: number }

interface NameGrid { rows: number; columns: number; cells: readonly NameCell[] }

interface FileSelectPicture { width: number; height: number; colors: Uint8ClampedArray<ArrayBuffer> }

type FileSelectPictureKind = 'file-1' | 'file-2' | 'file-3' | 'fairy-up' | 'fairy-down' | 'ground';

export type {
  FileSelectFrame, FileSelectPicture, FileSelectPictureKind, NameCell, NameCellKind, NameGrid, NewGamePage,
  SaveFileView,
};
