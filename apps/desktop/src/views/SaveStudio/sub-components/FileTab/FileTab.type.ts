/* @layer renderer-components @kind types */
import type { SlotEntry } from '../../SaveStudio.type';

interface FileTabProps {
  profileName: string;
  entry: SlotEntry;
  locked: boolean;
  busy: boolean;
  onRename: (name: string) => void;
  onCreate: () => void;
  onDuplicate: () => void;
  onImport: () => void;
  onErase: () => void;
}

interface EmptyFileProps {
  damaged: boolean;
  writable: boolean;
  onCreate: () => void;
  onImport: () => void;
  onErase: () => void;
}

interface FileNameFieldProps {
  name: string;
  writable: boolean;
  onRename: (name: string) => void;
}

export type { EmptyFileProps, FileNameFieldProps, FileTabProps };
