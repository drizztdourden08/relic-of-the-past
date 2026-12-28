/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunFile } from './check-run.type';
import { RUN_VERSION } from '../record/run-record.constants';
import { RUN_FILE_KIND } from './code.constants';

const runFileText = (run: RunRecord): string => {
  const file: RunFile = { kind: RUN_FILE_KIND, v: RUN_VERSION, run };
  return `${JSON.stringify(file, null, 2)}\n`;
};

export { runFileText };
