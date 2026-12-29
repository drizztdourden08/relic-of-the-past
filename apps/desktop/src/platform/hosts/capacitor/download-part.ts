/* @layer renderer-other @kind logic */
import { CapacitorHttp } from '@capacitor/core';
import type { HttpHeaders, HttpResponse } from '@capacitor/core';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { LocalizedError } from '@app/storage/localized-error';
import { CONNECT_TIMEOUT_MS, DOWNLOAD_PART_BYTES, HTTP_ERRORS_FROM, HTTP_PARTIAL } from './capacitor.constants';
import type { DownloadPart } from './download.type';

const totalOf = (headers: HttpHeaders): number | null => {
  const range = Object.entries(headers).find(([name]) => name.toLowerCase() === 'content-range')?.[1];
  return Number(range?.split('/')[1]) || null;
};

const askFor = async (url: string, from: number): Promise<HttpResponse> => {
  try {
    return await CapacitorHttp.get({
      url,
      responseType: 'arraybuffer',
      connectTimeout: CONNECT_TIMEOUT_MS,
      headers: { 'Accept-Encoding': 'identity', Range: `bytes=${from}-${from + DOWNLOAD_PART_BYTES - 1}` },
    });
  } catch {
    throw new LocalizedError(msg('errors:download.unreachable'));
  }
};

const downloadPart = async (url: string, from: number): Promise<DownloadPart> => {
  const reply = await askFor(url, from);
  const { status, headers } = reply;
  const data: unknown = reply.data;
  if (status >= HTTP_ERRORS_FROM) throw new LocalizedError(msg('errors:download.failed', { status: String(status) }));
  const bytes = Uint8Array.from(atob(String(data)), (char) => char.charCodeAt(0));
  return { bytes, total: status === HTTP_PARTIAL ? totalOf(headers) : from + bytes.length };
};

export { downloadPart };
