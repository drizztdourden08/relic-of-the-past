/* @layer shared-run @kind logic */
import type { ProofPart } from './proof-log.type';
import type { PlayedMods } from './proof-mods.type';

const modsOfPart = ({ mods, blobs }: ProofPart): PlayedMods | null =>
  (mods === undefined ? null : { ...mods, list: mods.list.map((mod) => ({ ...mod, code: blobs[mod.code] ?? new Uint8Array() })) });

export { modsOfPart };
