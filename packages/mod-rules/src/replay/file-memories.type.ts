/* @layer packages @kind types */
import type { RulesMemory } from '../dispatcher/hook-dispatcher.type';

interface FileMemory { checksum: number; mods: RulesMemory }

interface FileMemories {
  files: () => readonly FileMemory[];
  of: (checksum: number) => RulesMemory | null;
  keep: (checksum: number, mods: RulesMemory) => void;
}

export type { FileMemories, FileMemory };
