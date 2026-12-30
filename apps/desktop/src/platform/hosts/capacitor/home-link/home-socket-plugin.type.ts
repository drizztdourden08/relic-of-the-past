/* @layer renderer-other @kind types */
import type { PluginListenerHandle } from '@capacitor/core';
import type { HomeAnswer, HomeHost, HomeSocketEvent, HomeSocketRequest } from '@app/ipc/home-link-contract.type';

interface HomeSocketPlugin {
  ask: (host: HomeHost) => Promise<HomeAnswer>;
  open: (request: HomeSocketRequest) => Promise<void>;
  send: (part: { id: string; text: string }) => Promise<void>;
  close: (part: { id: string }) => Promise<void>;
  addListener: (event: 'socket', listener: (event: HomeSocketEvent) => void) => Promise<PluginListenerHandle>;
}

export type { HomeSocketPlugin };
