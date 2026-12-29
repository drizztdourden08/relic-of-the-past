/* @layer renderer-other @kind types */
import type { ProgramFile } from '@rotp/build-code';

interface ReadProgram {
  files: ProgramFile[];
  isDebug: boolean;
}

interface ProgramFilesPlugin {
  read: () => Promise<ReadProgram>;
}

export type { ProgramFilesPlugin };
