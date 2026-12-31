/* @layer packages @kind types */
import type { ModFinding } from '../check/mod-finding.type';

interface PackAbout {
  name?: string;
  version?: string;
  changes?: string;
  picture?: { file: string; bytes: Uint8Array };
}

interface PackedMod {
  bytes: Uint8Array;
  sha256: string;
  fileName: string;
}

interface PackResult {
  findings: readonly ModFinding[];
  packed: PackedMod | null;
}

export type { PackAbout, PackedMod, PackResult };
