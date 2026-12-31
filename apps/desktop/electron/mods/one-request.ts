/* @layer electron-main @kind logic */
import { request as ask } from 'https';
import type { IncomingMessage } from 'http';
import { MOD_NET_KEPT_HEADERS, MOD_NET_LIMITS } from '@rotp/mods';
import type { OneAnswer, OneRequest } from './one-request.type';
import { publicLookup } from './public-lookup';

const headersOf = ({ headers }: IncomingMessage): Record<string, string> =>
  Object.fromEntries(Object.entries(headers).flatMap(([name, value]) => (value === undefined || name === 'set-cookie' ? [] : [[name, String(value)]])));

const bodyOf = (answer: IncomingMessage): Promise<Uint8Array> => new Promise((resolve, reject) => {
  const parts: Buffer[] = [];
  let size = 0;
  answer.on('data', (part: Buffer) => {
    size += part.length;
    if (size > MOD_NET_LIMITS.responseBytes) answer.destroy(new Error('The answer is larger than 20 MB.'));
    else parts.push(part);
  });
  answer.on('end', () => resolve(new Uint8Array(Buffer.concat(parts))));
  answer.on('error', reject);
});

const oneRequest = ({ modId, url, request }: OneRequest): Promise<OneAnswer> => new Promise((resolve, reject) => {
  const own = Object.fromEntries(Object.entries(request.headers).filter(([name]) => !MOD_NET_KEPT_HEADERS.has(name.toLowerCase())));
  const sent = ask(url, {
    method: request.method, headers: { ...own, 'user-agent': `RelicOfThePast mod ${modId}` }, lookup: publicLookup, agent: false, signal: AbortSignal.timeout(MOD_NET_LIMITS.answerMs),
  }, (answer) => {
    bodyOf(answer).then((body) => {
      const headers = headersOf(answer);
      resolve({ url: url.href, status: answer.statusCode ?? 0, headers, body, location: headers.location ?? null });
    }, reject);
  });
  sent.on('error', reject);
  sent.end(request.body ?? undefined);
});

export { oneRequest };
