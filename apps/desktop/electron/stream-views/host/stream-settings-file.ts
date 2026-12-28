/* @layer electron-main @kind logic */
import { readJsonFile, writeJsonFile } from '@drizztdourden08/brock-electron/main';
import { isNetworkKey, normalizeSettings } from '@rotp/stream-views';
import type { StreamViewsSettings } from '@rotp/stream-views';
import { newNetworkKey } from './new-network-key';

const withKey = (settings: StreamViewsSettings): StreamViewsSettings => {
  const needsKey = settings.access === 'local-network' && !isNetworkKey(settings.networkKey);
  return needsKey ? { ...settings, networkKey: newNetworkKey() } : settings;
};

const readStreamSettings = async (file: string): Promise<StreamViewsSettings> =>
  normalizeSettings(await readJsonFile<unknown>(file, null));

const writeStreamSettings = async (file: string, raw: unknown): Promise<StreamViewsSettings> => {
  const settings = withKey(normalizeSettings(raw));
  await writeJsonFile(file, settings);
  return settings;
};

export { readStreamSettings, writeStreamSettings };
