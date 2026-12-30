/* @layer renderer-stores @kind types */
import type { FileSelectLook } from '@rotp/features';
import type { FilesView } from '@app/file-select';

interface FileSelectStore {
  look: FileSelectLook;
  language: string | null;
  view: FilesView | null;
  open: boolean;
  setLook: (look: FileSelectLook) => void;
  setLanguage: (language: string | null) => void;
  show: (view: FilesView) => void;
  close: () => void;
}

export type { FileSelectStore };
