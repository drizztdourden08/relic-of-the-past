/* @layer shared-run @kind logic */
import type { ProofCore } from '../core/proof-core.type';
import { modsOfPart } from '../log/mods-of-part';
import type { ProofModFile } from '../log/proof-mods.type';
import type { ReplayInput } from './replay-part.type';

const openModsOfPart = (core: ProofCore, { part, openMods }: ReplayInput): (() => readonly ProofModFile[]) => {
  const mods = modsOfPart(part);
  const opened = mods === null ? undefined : openMods?.(core, mods);
  return () => opened?.files() ?? [];
};

export { openModsOfPart };
