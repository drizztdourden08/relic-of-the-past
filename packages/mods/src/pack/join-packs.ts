/* @layer packages @kind logic */
import { zipEntries } from '@rotp/roms';
import { jsonFindings } from '../check/json/json-findings';
import type { ModFileMap } from '../check/mod-finding.type';
import type { JoinedPacks } from './join-packs.type';

const PACK_FOLDER_RE = /^((?:[^/]+\/)*[^/]+\.(?:rspr|msul|rnames|rhud|rlang|rsp))\/(.+)$/;

const joinPacks = async (files: ModFileMap): Promise<JoinedPacks> => {
  const plain = new Map<string, Uint8Array>();
  const folders = new Map<string, { name: string; bytes: Uint8Array }[]>();
  const inside = new Map<string, Uint8Array>();
  for (const [path, bytes] of files) {
    const [, pack, name] = PACK_FOLDER_RE.exec(path) ?? [];
    if (pack === undefined || name === undefined) plain.set(path, bytes);
    else {
      folders.set(pack, [...(folders.get(pack) ?? []), { name, bytes }]);
      inside.set(path, bytes);
    }
  }
  for (const [pack, entries] of folders) {
    const sorted = [...entries].sort((one, other) => (one.name < other.name ? -1 : 1));
    plain.set(pack, await zipEntries(sorted, { store: false }));
  }
  return { files: plain, findings: jsonFindings(inside) };
};

export { joinPacks };
