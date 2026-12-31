/* @layer packages @kind types */
import type { FoundMod } from '../read/read-mod.type';

interface OpenedRmod {
  mod: FoundMod;
  sha256: string;
  bytes: Uint8Array;
  files: ReadonlyMap<string, Uint8Array>;
}

export type { OpenedRmod };
