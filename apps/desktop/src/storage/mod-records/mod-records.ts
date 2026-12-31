/* @layer renderer-lib @kind logic */
import { platformFiles } from '../platform-files';
import type { ModRecord } from './mod-record.type';

const recordFile = (profileId: string, modId: string): string => `profiles/${profileId}/mods/${modId}.json`;

const recordIn = (text: string | null): ModRecord => {
  if (text === null) return { version: null, settings: {}, data: {} };
  const { version = null, settings = {}, data = {} } = JSON.parse(text) as Partial<ModRecord>;
  return { version, settings, data };
};

const modRecords = {
  load: async (profileId: string, modId: string): Promise<ModRecord> => recordIn(await platformFiles().readText(recordFile(profileId, modId)).catch(() => null)),
  save: async (profileId: string, modId: string, record: ModRecord): Promise<void> => {
    await platformFiles().mkdir(`profiles/${profileId}/mods`);
    await platformFiles().writeText(recordFile(profileId, modId), JSON.stringify(record, null, 2));
  },
  remove: (profileId: string, modId: string): Promise<void> => platformFiles().remove(recordFile(profileId, modId)).catch(() => undefined),
};

export { modRecords };
