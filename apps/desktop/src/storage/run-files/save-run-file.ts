/* @layer renderer-lib @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import { RUN_FILE_EXTENSION, liveCode, runFileText } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import { RUN_FILE_PREFIX } from './run-files.constants';

const saveRunFile = async (run: RunRecord): Promise<boolean> => {
  const name = `${RUN_FILE_PREFIX}${liveCode(run)}.${RUN_FILE_EXTENSION}`;
  const bytes = new TextEncoder().encode(runFileText(run));
  const { saved } = await getPlatform().filePicker.saveFile({ name, bytes, extensions: [RUN_FILE_EXTENSION] });
  return saved;
};

export { saveRunFile };
