/* @layer electron-main @kind logic */
import type { IncomingMessage } from 'http';
import { TARGET_BASE } from './server.constants';

const readTarget = (request: IncomingMessage): { url: URL; path: string } | null => {
  try {
    const url = new URL(request.url ?? '/', TARGET_BASE);
    return { url, path: decodeURIComponent(url.pathname) };
  } catch {
    return null;
  }
};

export { readTarget };
