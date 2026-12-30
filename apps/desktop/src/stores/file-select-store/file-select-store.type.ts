/* @layer renderer-stores @kind types */
import type { FileSelectLook } from '@rotp/features';
import type { FilesView } from '@app/file-select';

interface FileSelectStore {
  look: FileSelectLook;
  view: FilesView | null;
  open: boolean;
  setLook: (look: FileSelectLook) => void;
  show: (view: FilesView) => void;
  close: () => void;
}

export type { FileSelectStore };
