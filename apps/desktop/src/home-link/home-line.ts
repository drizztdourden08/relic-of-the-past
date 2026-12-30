/* @layer renderer-lib @kind logic */
import type { HomeSocketEvent, HomeSocketRequest } from '@app/ipc/home-link-contract.type';
import type { HomeLinkPort } from '@app/platform/home-link-port.type';
import type { LineEvents, LineResult } from './home-link.type';

const ears = new Map<string, (event: HomeSocketEvent) => void>();

const heardPorts = new WeakSet<HomeLinkPort>();

const listenTo = (port: HomeLinkPort): void => {
  if (heardPorts.has(port)) return;
  heardPorts.add(port);
  port.onEvent((event) => ears.get(event.id)?.(event));
};

const homeLine = (port: HomeLinkPort, request: Omit<HomeSocketRequest, 'id'>, events: LineEvents): Promise<LineResult> => new Promise((resolve) => {
  listenTo(port);
  const id = crypto.randomUUID();
  const line = {
    send: (text: string): void => void port.send(id, text).catch(() => undefined),
    close: (): void => void port.close(id).catch(() => undefined),
  };
  let isOpen = false;
  ears.set(id, (event) => {
    if (event.kind === 'message') events.message(event.text);
    else if (event.kind === 'open') {
      isOpen = true;
      resolve({ line });
    } else {
      ears.delete(id);
      if (isOpen) events.close(event.code);
      else resolve({ reason: event.reason });
    }
  });
  port.open({ ...request, id }).catch(() => {
    ears.delete(id);
    resolve({ reason: 'silent' });
  });
});

export { homeLine };
