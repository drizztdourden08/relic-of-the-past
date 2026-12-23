/* @layer shared-storage @kind logic */
import JSZip from 'jszip';
import type { WalkZipOptions } from './archive.type';

const baseName = (path: string): string => path.split('/').pop() ?? path;

/** Hands over one unpacked file at a time, so a large archive is never held unpacked as a whole. */
const walkZip = async (bytes: Uint8Array, options: WalkZipOptions): Promise<number> => {
  const { accept = () => true, onEntry } = options;
  const zip = await JSZip.loadAsync(bytes);
  const wanted = Object.values(zip.files).filter((entry) => !entry.dir && accept(baseName(entry.name)));
  for (const [index, entry] of wanted.entries()) {
    await onEntry({ name: baseName(entry.name), bytes: await entry.async('uint8array') }, index + 1, wanted.length);
  }
  return wanted.length;
};

export { walkZip };
