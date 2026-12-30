/* @layer renderer-other @kind logic */
import type { HomeLinkPort } from '../../../home-link-port.type';
import { HOME_SOCKET } from './home-socket-plugin.constants';

const createCapacitorHomeLink = (): HomeLinkPort => ({
  takesPlain: false,
  ask: (host) => HOME_SOCKET.ask(host),
  open: (request) => HOME_SOCKET.open(request),
  send: (id, text) => HOME_SOCKET.send({ id, text }),
  close: (id) => HOME_SOCKET.close({ id }),
  onEvent: (listener) => { void HOME_SOCKET.addListener('socket', listener); },
});

export { createCapacitorHomeLink };
