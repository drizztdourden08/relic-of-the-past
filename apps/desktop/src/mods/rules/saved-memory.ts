/* @layer renderer-app @kind logic */
import { getProfileId } from '@rotp/game-core';
import type { StateStampMods } from '@rotp/game-core';
import { log } from '@app/log-bus';
import { rulesMemoryFiles } from '@app/storage/mod-records';
import type { FileMemory } from '@app/storage/mod-records';
import { FILES_REMEMBERED } from './rules.constants';

const kept: { files: readonly FileMemory[] } = { files: [] };

const savedMemory = {
  load: async (): Promise<void> => {
    const profileId = getProfileId();
    kept.files = profileId === null ? [] : await rulesMemoryFiles.load(profileId);
  },
  of: (checksum: number): StateStampMods | null => kept.files.find((one) => one.checksum === checksum)?.mods ?? null,
  keep: (checksum: number, mods: StateStampMods): void => {
    kept.files = [{ checksum, mods }, ...kept.files.filter((one) => one.checksum !== checksum)].slice(0, FILES_REMEMBERED);
    const profileId = getProfileId();
    if (profileId === null) return;
    rulesMemoryFiles.save(profileId, kept.files).catch((error: unknown) => { log.app(`The memory of the rules was not saved: ${String(error)}`, 'error'); });
  },
};

export { savedMemory };
