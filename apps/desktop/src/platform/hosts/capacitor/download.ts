/* @layer renderer-other @kind logic */
import type { DownloadProgress } from '@app/download/download.type';
import { downloadPart } from './download-part';

const downloadOnPhone = async (url: string, onProgress?: DownloadProgress): Promise<Uint8Array> => {
  const parts: Uint8Array[] = [];
  let loaded = 0;
  let total: number | null;
  do {
    const part = await downloadPart(url, loaded);
    parts.push(part.bytes);
    loaded += part.bytes.length;
    ({ total } = part);
    onProgress?.(loaded, total);
    if (part.bytes.length === 0) break;
  } while (total !== null && loaded < total);
  return new Uint8Array(await new Blob(parts as BlobPart[]).arrayBuffer());
};

export { downloadOnPhone };
