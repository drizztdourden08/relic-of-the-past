/* @layer renderer-stores @kind types */
import type { FileSelectLook, NameKeyboardKind } from '@rotp/features';
import type { FilesView, KeyboardState } from '@app/file-select';

interface FileSelectStore {
  glowingFileFairy: boolean;
  look: FileSelectLook;
  language: string | null;
  view: FilesView | null;
  nameKeyboard: NameKeyboardKind;
  keyboard: KeyboardState | null;
  open: boolean;
  setLook: (look: FileSelectLook) => void;
  setLanguage: (language: string | null) => void;
  setNameKeyboard: (kind: NameKeyboardKind) => void;
  setKeyboard: (keyboard: KeyboardState | null) => void;
  show: (view: FilesView) => void;
  close: () => void;
}

export type { FileSelectStore };
