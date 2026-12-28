/* @layer shared-run @kind logic */
import type { RunFile } from './check-run.type';
import { RUN_FILE_KIND } from './code.constants';

const parseRunFile = (text: string): unknown => {
  try {
    const file = JSON.parse(text) as Partial<RunFile> | null;
    return file?.kind === RUN_FILE_KIND ? file.run ?? null : null;
  } catch {
    return null;
  }
};

export { parseRunFile };
