/* @layer shared-storage @kind logic */
import { Capacitor } from '@capacitor/core';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { downloadOnPhone } from '@app/platform/hosts/capacitor/download';
import { LocalizedError } from '@app/storage/localized-error';
import type { DownloadProgress } from './download.type';

const fetchToBytes = async (url: string, onProgress?: DownloadProgress): Promise<Uint8Array> => {
  if (Capacitor.isNativePlatform()) return downloadOnPhone(url, onProgress);
  const res = await fetch(url);
  if (!res.ok) throw new LocalizedError(msg('errors:download.failed', { status: String(res.status) }));
  const total = Number(res.headers.get('content-length')) || null;
  if (!res.body || !onProgress) return new Uint8Array(await res.arrayBuffer());

  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let loaded = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loaded += value.length;
    onProgress(loaded, total);
  }
  const all = new Uint8Array(loaded);
  let offset = 0;
  for (const chunk of chunks) { all.set(chunk, offset); offset += chunk.length; }
  return all;
};

export { fetchToBytes };
