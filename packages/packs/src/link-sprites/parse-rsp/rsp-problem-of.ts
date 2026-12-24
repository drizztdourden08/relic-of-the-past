/* @layer shared-storage @kind logic */
import JSZip from 'jszip';
import { MANIFEST_ENTRY, RSP_VERSION } from '@rotp/hub-contracts';
import type { PackFileProblem } from '@rotp/hub-contracts';
import { looksLikeZip } from './looks-like-zip';

const rspProblemOf = async (bytes: Uint8Array): Promise<PackFileProblem> => {
  if (!looksLikeZip(bytes)) return 'wrong-kind';
  try {
    const manifestFile = (await JSZip.loadAsync(bytes)).file(MANIFEST_ENTRY);
    if (!manifestFile) return 'wrong-kind';
    const manifest = JSON.parse(await manifestFile.async('string')) as { format?: unknown; version?: unknown } | null;
    if (manifest?.format !== 'rsp') return 'wrong-kind';
    return typeof manifest.version === 'number' && manifest.version > RSP_VERSION ? 'newer' : 'damaged';
  } catch {
    return 'damaged';
  }
};

export { rspProblemOf };
