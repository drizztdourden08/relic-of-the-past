/* @layer electron-main @kind logic */
import type { IncomingMessage } from 'http';
import { SPRITES_PATH_PREFIX, routeByPath, sceneIdOfPath } from '@rotp/stream-views';
import { DEV_PAGE_BASE, DEV_PAGE_PATH, META_POLICY } from './server.constants';
import type { Answer } from './server.type';

interface DevRequest {
  devServer: string;
  url: URL;
  page: boolean;
  request: IncomingMessage;
}

const STYLE = 'text/css';

const SCRIPT = 'application/javascript';

const forPage = (html: string): string => html.replace(META_POLICY, '').replace('<head>', `<head>${DEV_PAGE_BASE}`);

const isOwnPath = (path: string): boolean =>
  path.startsWith(SPRITES_PATH_PREFIX) || routeByPath(path) !== null || sceneIdOfPath(path) !== null;

const acceptOf = (request: IncomingMessage, page: boolean): string => {
  if (page) return 'text/html';
  return request.headers.accept?.includes(STYLE) ? STYLE : SCRIPT;
};

const devAnswer = async ({ devServer, url, page, request }: DevRequest): Promise<Answer | null> => {
  if (!page && isOwnPath(url.pathname)) return null;
  const wanted = page ? DEV_PAGE_PATH : `${url.pathname}${url.search}`;
  try {
    const response = await fetch(new URL(wanted, devServer), { headers: { accept: acceptOf(request, page) } });
    if (!response.ok) return null;
    const type = response.headers.get('content-type') ?? SCRIPT;
    const body = page ? Buffer.from(forPage(await response.text())) : Buffer.from(await response.arrayBuffer());
    return { status: 200, type, body };
  } catch {
    return null;
  }
};

export { devAnswer };
