/* @layer electron-main @kind logic */
import { readJsonFile } from '@drizztdourden08/brock-electron/main';
import { normalizeSettings } from '@rotp/stream-views';
import type { StreamViewsSettings } from '@rotp/stream-views';

const readStreamSettings = async (file: string): Promise<StreamViewsSettings> =>
  normalizeSettings(await readJsonFile<unknown>(file, null));

export { readStreamSettings };
