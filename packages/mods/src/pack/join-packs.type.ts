/* @layer packages @kind types */
import type { ModFinding } from '../check/mod-finding.type';

interface JoinedPacks {
  files: ReadonlyMap<string, Uint8Array>;
  findings: readonly ModFinding[];
}

export type { JoinedPacks };
