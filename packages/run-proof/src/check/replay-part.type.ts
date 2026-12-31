/* @layer shared-run @kind types */
import type { ProofCore } from '../core/proof-core.type';
import type { PlayedMods, ProofModFile } from '../log/proof-mods.type';
import type { ProofPart } from '../log/proof-log.type';

type OpenMods = (core: ProofCore, mods: PlayedMods) => { files: () => readonly ProofModFile[] };

interface ReplayInput {
  part: ProofPart;
  makeCore: () => Promise<ProofCore>;
  assets: Uint8Array;
  rest?: () => Promise<void>;
  openMods?: OpenMods;
}

interface ReplayedPart {
  checks: Uint32Array;
  saves: Set<number>;
  frames: number;
  modFiles: readonly ProofModFile[];
}

export type { OpenMods, ReplayedPart, ReplayInput };
