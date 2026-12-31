/* @layer renderer-app @kind types */
import type { ModRecord } from '@app/storage/mod-records';
import type { AppBox } from '../box/open-app-box.type';

interface RunningMod {
  profileId: string;
  version: string;
  record: ModRecord;
  box: AppBox | null;
}

export type { RunningMod };
