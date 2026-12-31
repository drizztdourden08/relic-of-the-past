/* @layer shared-run @kind logic */
import type { ProofPart } from '../log/proof-log.type';

const blankPart = (part: ProofPart): ProofPart => ({ ...part, mods: undefined, boot: { ...part.boot, save: null }, calls: [], runs: new Uint32Array(), checks: new Uint32Array() });

export { blankPart };
