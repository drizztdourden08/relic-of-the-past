/* @layer electron-main @kind logic */
import { MOD_NET_LIMITS, MOD_NET_METHODS } from '@rotp/mods';
import type { ModFetched, ModRequest, ModResponse } from '@app/ipc';
import { checkedAddress } from './checked-address';
import { grantedTo } from './granted-to';
import { oneRequest } from './one-request';

const busy = new Map<string, number>();

const follow = async (modId: string, request: ModRequest): Promise<ModResponse> => {
  const granted = await grantedTo(modId);
  let url = checkedAddress(request.url, granted);
  let now = request;
  for (let turn = 0; turn <= MOD_NET_LIMITS.redirects; turn += 1) {
    const { location, ...answer } = await oneRequest({ modId, url, request: now });
    if (location === null || answer.status < 300 || answer.status >= 400) return answer;
    url = checkedAddress(location, granted, url);
    if (answer.status !== 307 && answer.status !== 308) now = { ...now, method: now.method === 'HEAD' ? 'HEAD' : 'GET', body: null };
  }
  throw new Error('The address leads to another one too often.');
};

const fetchForMod = async (modId: string, request: ModRequest): Promise<ModFetched> => {
  const running = busy.get(modId) ?? 0;
  if (running >= MOD_NET_LIMITS.atOnce) return { ok: false, error: `This mod may wait for ${MOD_NET_LIMITS.atOnce} answers at once.` };
  if (!MOD_NET_METHODS.has(request.method) || (request.body?.length ?? 0) > MOD_NET_LIMITS.requestBytes) return { ok: false, error: 'This request is not allowed.' };
  busy.set(modId, running + 1);
  try {
    return { ok: true, response: await follow(modId, request) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  } finally {
    busy.set(modId, (busy.get(modId) ?? 1) - 1);
  }
};

export { fetchForMod };
