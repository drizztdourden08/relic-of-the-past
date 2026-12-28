/* @layer renderer-lib @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import { RUN_FILE_EXTENSION } from '@rotp/run-record';
import type { PickedRunText } from './run-files.type';

const pickRunFile = async (): Promise<PickedRunText | null> => {
  const picked = await getPlatform().filePicker.pickFile({ extensions: [RUN_FILE_EXTENSION], anyType: 'mobile' });
  return picked === null ? null : { name: picked.name, text: new TextDecoder().decode(picked.bytes) };
};

export { pickRunFile };
