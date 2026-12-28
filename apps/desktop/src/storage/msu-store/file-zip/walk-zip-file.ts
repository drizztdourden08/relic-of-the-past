/* @layer renderer-lib @kind logic */
import { entryData, readZipDirectory } from '@rotp/hub-contracts';
import { walkZip } from '@rotp/roms';
import type { WalkZipOptions } from '@rotp/roms';
import { fileRangeReader } from './file-range-reader';

const baseName = (path: string): string => path.split('/').pop() ?? path;

const walkZipFile = async (file: Blob, options: WalkZipOptions): Promise<number> => {
  const { accept = () => true, onEntry } = options;
  const source = fileRangeReader(file);
  const directory = await readZipDirectory(source).catch(() => null);
  if (!directory) return walkZip(new Uint8Array(await file.arrayBuffer()), options);

  const wanted = directory.filter((entry) => !entry.name.endsWith('/') && accept(baseName(entry.name)));
  for (const [index, entry] of wanted.entries()) {
    await onEntry({ name: baseName(entry.name), bytes: await entryData(source, entry) }, index + 1, wanted.length);
  }
  return wanted.length;
};

export { walkZipFile };
