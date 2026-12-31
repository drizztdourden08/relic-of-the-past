/* @layer renderer-app @kind logic */
import { getProfileId } from '@rotp/game-core';
import { fileMemories } from '@rotp/mod-rules';
import type { FileMemory, RulesMemory } from '@rotp/mod-rules';
import { log } from '@app/log-bus';
import { rulesMemoryFiles } from '@app/storage/mod-records';

const kept = { memories: fileMemories([]) };

const savedMemory = {
  load: async (): Promise<void> => {
    const profileId = getProfileId();
    kept.memories = fileMemories(profileId === null ? [] : await rulesMemoryFiles.load(profileId));
  },
  files: (): readonly FileMemory[] => kept.memories.files(),
  of: (checksum: number): RulesMemory | null => kept.memories.of(checksum),
  keep: (checksum: number, mods: RulesMemory): void => {
    kept.memories.keep(checksum, mods);
    const profileId = getProfileId();
    if (profileId === null) return;
    rulesMemoryFiles.save(profileId, kept.memories.files()).catch((error: unknown) => { log.app(`The memory of the rules was not saved: ${String(error)}`, 'error'); });
  },
};

export { savedMemory };
