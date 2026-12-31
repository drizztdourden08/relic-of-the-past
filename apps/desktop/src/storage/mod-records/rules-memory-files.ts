/* @layer renderer-lib @kind logic */
import { platformFiles } from '../platform-files';
import type { FileMemory } from './rules-memory-files.type';

const memoryFile = (profileId: string): string => `profiles/${profileId}/mods/rules-memory/files.json`;

const rulesMemoryFiles = {
  load: async (profileId: string): Promise<FileMemory[]> => {
    const text = await platformFiles().readText(memoryFile(profileId)).catch(() => null);
    return text === null ? [] : JSON.parse(text) as FileMemory[];
  },
  save: async (profileId: string, files: readonly FileMemory[]): Promise<void> => {
    await platformFiles().mkdir(`profiles/${profileId}/mods/rules-memory`);
    await platformFiles().writeText(memoryFile(profileId), JSON.stringify(files));
  },
};

export { rulesMemoryFiles };
