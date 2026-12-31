/* @layer renderer-app @kind logic */
import { hostApi } from '@drizztdourden08/brock-react';
import type { ModRequest, ModResponse } from '@app/ipc';

const textOf = (value: unknown): string => (typeof value === 'string' ? value : '');

const bodyOf = (value: unknown): Uint8Array | null => {
  if (value === undefined || value === null) return null;
  if (value instanceof Uint8Array) return value;
  return new TextEncoder().encode(typeof value === 'string' ? value : JSON.stringify(value));
};

const requestOf = (address: unknown, options: unknown): ModRequest => {
  const { method = 'GET', headers = {}, body } = (options ?? {}) as Partial<Record<'method' | 'headers' | 'body', unknown>>;
  const pairs = Object.entries(headers as Record<string, unknown>).map(([name, value]): [string, string] => [name, String(value)]);
  return { url: textOf(address), method: textOf(method).toUpperCase(), headers: Object.fromEntries(pairs), body: bodyOf(body) };
};

const fetchFromApp = async (modId: string, address: unknown, options: unknown): Promise<ModResponse> => {
  const api = hostApi();
  if (api === null || !('fetchForMod' in api)) throw new Error('Mods cannot go online on this device yet.');
  const answer = await api.fetchForMod(modId, requestOf(address, options));
  if (!answer.ok) throw new Error(answer.error);
  return answer.response;
};

export { fetchFromApp };
