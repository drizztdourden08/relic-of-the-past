/* @layer renderer-lib @kind logic */
import { requireHostApi } from '@drizztdourden08/brock-react';
import { FEED_PORT_MESSAGE } from '@rotp/stream-views';
import type { ServerStatus, StreamViewsSettings } from '@rotp/stream-views';
import type { StreamViewsApi } from '@app/ipc/stream-views-contract.type';
import { isDemand } from './is-demand';
import { spriteFolder } from './sprite-folder';
import { startStreamFeed } from './start-stream-feed';
import type { FeedLink } from './stream-feed.type';

const link: FeedLink = {
  wanted: false, asking: false, port: null, run: null, sound: { sound: 'computer', keepLocalSound: false },
};

const installed = { done: false };

const streamApi = (): StreamViewsApi | undefined => requireHostApi().streamViews;

const drop = (): void => {
  link.run?.stop();
  link.run = null;
  link.port?.close();
  link.port = null;
};

const onPort = (event: MessageEvent): void => {
  const data: unknown = event.data;
  const [port] = event.ports;
  if (port === undefined) return;
  if (typeof data !== 'object' || data === null || (data as { type?: unknown }).type !== FEED_PORT_MESSAGE) return;
  drop();
  if (!link.wanted) {
    port.close();
    return;
  }
  const run = startStreamFeed({ port, sound: link.sound });
  link.port = port;
  link.run = run;
  port.onmessage = (message) => {
    if (isDemand(message.data)) run.follow(message.data);
  };
};

const ask = async (): Promise<void> => {
  if (link.asking || link.run !== null) return;
  link.asking = true;
  await requireHostApi().streamViews.connectFeed({ spriteFolder: spriteFolder() }).catch(() => false);
  link.asking = false;
};

const apply = (wanted: boolean): void => {
  const changed = wanted !== link.wanted;
  link.wanted = wanted;
  if (wanted) {
    if (changed) window.addEventListener('message', onPort);
    void ask();
    return;
  }
  if (!changed) return;
  window.removeEventListener('message', onPort);
  drop();
};

const installStreamFeed = (): void => {
  if (installed.done) {
    if (link.wanted) void ask();
    return;
  }
  installed.done = true;
  const api = streamApi();
  if (api === undefined) return;
  const seen: { settings: StreamViewsSettings | null; status: ServerStatus | null } = { settings: null, status: null };
  const judge = (): void => {
    if (seen.settings === null || seen.status === null) return;
    link.sound = seen.settings;
    link.run?.setSound(seen.settings);
    apply(seen.settings.enabled && seen.status.running);
  };
  api.onSettingsChanged((settings) => {
    seen.settings = settings;
    judge();
  });
  api.onStatusChanged((status) => {
    seen.status = status;
    judge();
  });
  void Promise.all([api.getSettings(), api.status()]).then(([settings, status]) => {
    seen.settings ??= settings;
    seen.status ??= status;
    judge();
  }).catch(() => undefined);
};

export { installStreamFeed };
