/* @layer renderer-other @kind types */
import type { HomeAnswer, HomeHost, HomeSocketEvent, HomeSocketRequest } from '@app/ipc/home-link-contract.type';

interface HomeLinkPort {
  takesPlain: boolean;
  ask: (host: HomeHost) => Promise<HomeAnswer>;
  open: (request: HomeSocketRequest) => Promise<void>;
  send: (id: string, text: string) => Promise<void>;
  close: (id: string) => Promise<void>;
  onEvent: (listener: (event: HomeSocketEvent) => void) => void;
}

export type { HomeLinkPort };
