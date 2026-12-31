/* @layer packages @kind logic */
import { zipEntries } from '@rotp/roms';
import { readRmod } from '../archive/read-rmod';
import { RMOD_EXTENSION } from '../archive/rmod.constants';
import { checkMod } from '../check/check-mod';
import type { CheckOptions, ModFileMap } from '../check/mod-finding.type';
import { claimsOfRmod } from '../content/claims-of-rmod';
import { MOD_MANIFEST_FILE } from '../manifest/mod-manifest.constants';
import { ModReadError } from '../read/mod-read-error';
import { isLeftOut } from './is-left-out';
import { joinPacks } from './join-packs';
import type { PackAbout, PackResult } from './pack-mod.type';
import { withAbout } from './with-about';

const inOrder = ([one]: readonly [string, Uint8Array], [other]: readonly [string, Uint8Array]): number => {
  if (one === MOD_MANIFEST_FILE) return -1;
  if (other === MOD_MANIFEST_FILE) return 1;
  return one < other ? -1 : 1;
};

const packMod = async (files: ModFileMap, about: PackAbout = {}, options: CheckOptions = {}): Promise<PackResult> => {
  const joined = await joinPacks(new Map([...withAbout(files, about)].filter(([name]) => !isLeftOut(name))));
  const own = new Map([...joined.files].sort(inOrder));
  const findings = [...joined.findings, ...await checkMod(own, options)];
  if (findings.some(({ level }) => level === 'error')) return { findings, packed: null };
  const bytes = await zipEntries([...own].map(([name, one]) => ({ name, bytes: one })), { store: false });
  try {
    const opened = await readRmod(bytes);
    await claimsOfRmod(opened);
    const { id, manifest: { version } } = opened.mod;
    return { findings, packed: { bytes, sha256: opened.sha256, fileName: `${id}-${version}.${RMOD_EXTENSION}` } };
  } catch (error) {
    if (!(error instanceof ModReadError)) throw error;
    return { findings: [{ level: 'error', file: '', problem: error.problem }, ...findings], packed: null };
  }
};

export { packMod };
