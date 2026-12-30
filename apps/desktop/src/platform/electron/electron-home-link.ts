/* @layer renderer-other @kind logic */
import { requireHostApi } from '@drizztdourden08/brock-react';
import type { HomeLinkPort } from '../home-link-port.type';

const createElectronHomeLink = (): HomeLinkPort => ({
  takesPlain: true,
  ask: (host) => requireHostApi().askHomeHost(host),
  open: (request) => requireHostApi().openHomeSocket(request),
  send: (id, text) => requireHostApi().sendHomeSocket(id, text),
  close: (id) => requireHostApi().closeHomeSocket(id),
  onEvent: (listener) => { requireHostApi().onHomeSocket(listener); },
});

export { createElectronHomeLink };
