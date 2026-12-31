/* @layer packages @kind logic */
import type { OpenedRmod } from '../archive/rmod.type';
import { colourClaims } from '../colours/colour-claims';
import { ModReadError } from '../read/mod-read-error';
import { CLAIMS_IN } from './claims-in.constants';

const claimsOfRmod = async ({ mod, files }: OpenedRmod): Promise<string[]> => {
  const claims = await Promise.all(mod.manifest.adds.content.map(async ({ kind, file }) => {
    const bytes = files.get(file);
    if (bytes === undefined) throw new ModReadError({ kind: 'missing-file', detail: file });
    return CLAIMS_IN[kind](bytes).catch((error: unknown) => { throw new ModReadError({ kind: 'bad-content', detail: `${file}: ${error instanceof Error ? error.message : String(error)}` }); });
  }));
  return [...new Set([...claims.flat(), ...colourClaims(mod.manifest)])];
};

export { claimsOfRmod };
