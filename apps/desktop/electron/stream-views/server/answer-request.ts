/* @layer electron-main @kind logic */
import type { IncomingMessage, ServerResponse } from 'http';
import { extname } from 'path';
import { KEY_PARAM, checkRequest } from '@rotp/stream-views';
import { devAnswer } from './dev-answer';
import { pageTargetOf } from './page-target';
import { readPageFile } from './read-page-file';
import { readTarget } from './read-target';
import { requestFacts } from './request-facts';
import { BINARY_TYPE, COMMON_HEADERS, CONTENT_TYPES, KEY_COOKIE, PAGE_FILE, PLAIN_TYPE } from './server.constants';
import type { ListenerScope, ServerState } from './server-state.type';
import type { Answer, DevRequest, PageTarget } from './server.type';

const plain = (status: number, text: string): Answer => ({ status, type: PLAIN_TYPE, body: Buffer.from(text) });

const send = (request: IncomingMessage, response: ServerResponse, { status, type, body, cookie }: Answer): void => {
  const headers = { ...COMMON_HEADERS, 'content-type': type, 'content-length': body.length, ...(cookie ? { 'set-cookie': cookie } : {}) };
  response.writeHead(status, headers);
  response.end(request.method === 'HEAD' ? undefined : body);
};

const loadTarget = async (target: PageTarget): Promise<Answer> => {
  if ('bytes' in target) return { status: 200, type: target.type, body: target.bytes };
  const body = await readPageFile(target.roots, target.relative);
  if (!body) return target.page ? plain(503, 'pages-not-built') : plain(404, 'not-found');
  return { status: 200, type: CONTENT_TYPES.get(extname(target.relative).toLowerCase()) ?? BINARY_TYPE, body };
};

const isStreamPage = (target: PageTarget | null): boolean =>
  target !== null && 'page' in target && target.page && target.relative === PAGE_FILE;

const cookieFor = (scope: ListenerScope, url: URL, target: PageTarget): string | undefined => {
  const key = url.searchParams.get(KEY_PARAM);
  const wanted = scope.from === 'network' && key !== null && 'page' in target && target.page;
  return wanted ? `${KEY_COOKIE}=${key}; Path=/; HttpOnly; SameSite=Strict` : undefined;
};

const fromDevServer = async (asked: DevRequest, built: Answer): Promise<Answer> =>
  (asked.page || built.status === 404 ? (await devAnswer(asked)) ?? built : built);

const answerFor = async (request: IncomingMessage, scope: ListenerScope, state: ServerState): Promise<Answer> => {
  const parsed = readTarget(request);
  if (!parsed) return plain(400, 'bad-request');
  const config = state.config();
  const refusal = checkRequest(requestFacts(request, parsed.url, scope, state), { hosts: scope.hosts, networkKey: config.networkKey });
  if (refusal) return plain(refusal === 'method' ? 405 : 403, refusal);
  const target = pageTargetOf(parsed.path, config, state.store.glyphs());
  const built = target ? { ...(await loadTarget(target)), cookie: cookieFor(scope, parsed.url, target) } : plain(404, 'not-found');
  const devServer = scope.from === 'this-computer' ? config.devServer : null;
  return devServer === null ? built : fromDevServer({ devServer, url: parsed.url, page: isStreamPage(target), request }, built);
};

const createAnswerRequest = (scope: ListenerScope, state: ServerState) => (request: IncomingMessage, response: ServerResponse): void => {
  answerFor(request, scope, state)
    .catch(() => plain(500, 'failed'))
    .then((answer) => send(request, response, answer))
    .catch(() => response.destroy());
};

export { createAnswerRequest };
