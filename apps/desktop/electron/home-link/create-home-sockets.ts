/* @layer electron-main @kind logic */
import type { HomeEnd, HomeSocketRequest } from '@app/ipc/home-link-contract.type';
import { BROKEN_CODE } from './home-link.constants';
import type { HomeSocketEntry, HomeSocketPush } from './home-link.type';
import { openPinned } from './open-pinned';

const createHomeSockets = (push: HomeSocketPush) => {
  const live = new Map<string, HomeSocketEntry>();

  const end = (id: string, code: number, reason: HomeEnd): void => {
    if (live.delete(id)) push({ id, kind: 'close', code, reason });
  };

  const open = async (request: HomeSocketRequest): Promise<void> => {
    const { id } = request;
    const entry: HomeSocketEntry = { isClosing: false, transport: null };
    live.set(id, entry);
    const opened = await openPinned(request);
    if ('reason' in opened) {
      end(id, BROKEN_CODE, opened.reason);
      return;
    }
    const { transport } = opened;
    entry.transport = transport;
    if (!entry.isClosing) push({ id, kind: 'open' });
    transport.listen((event) => {
      if (event.kind === 'text') push({ id, kind: 'message', text: event.text });
      else if (event.kind === 'close') end(id, event.code, 'closed');
    });
    if (entry.isClosing) transport.close();
  };

  const close = (id: string): void => {
    const entry = live.get(id);
    if (entry === undefined) return;
    entry.isClosing = true;
    entry.transport?.close();
  };

  return {
    open,
    send: (id: string, text: string): void => live.get(id)?.transport?.send(text),
    close,
    closeAll: (): void => [...live.keys()].forEach(close),
  };
};

export { createHomeSockets };
