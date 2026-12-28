/* @layer electron-main @kind logic */
import type { IncomingMessage } from 'http';
import { KEY_PARAM } from '@rotp/stream-views';
import type { PeerKind, RequestFacts } from '@rotp/stream-views';
import { KEY_COOKIE } from './server.constants';
import type { ListenerScope, ServerState } from './server-state.type';

const BASE = 'http://stream.invalid';

const cookieKey = (header: string | undefined): string | null => {
  for (const part of (header ?? '').split(';')) {
    const [name, value] = part.trim().split('=');
    if (name === KEY_COOKIE && value) return value;
  }
  return null;
};

const peerOn = ({ from }: ListenerScope, kind: PeerKind): PeerKind => {
  if (from === 'this-computer') return kind === 'this-computer' ? 'this-computer' : 'outside';
  return kind === 'outside' ? 'outside' : 'network';
};

const readTarget = (request: IncomingMessage): { url: URL; path: string } | null => {
  try {
    const url = new URL(request.url ?? '/', BASE);
    return { url, path: decodeURIComponent(url.pathname) };
  } catch {
    return null;
  }
};

const requestFacts = (request: IncomingMessage, url: URL, scope: ListenerScope, { peerKindOf }: ServerState): RequestFacts => ({
  method: request.method ?? '',
  host: request.headers.host ?? null,
  origin: request.headers.origin ?? null,
  peer: peerOn(scope, peerKindOf(request.socket.remoteAddress)),
  key: url.searchParams.get(KEY_PARAM) ?? cookieKey(request.headers.cookie),
});

export { readTarget, requestFacts };
