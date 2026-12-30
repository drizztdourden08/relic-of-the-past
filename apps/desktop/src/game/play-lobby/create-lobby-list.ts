/* @layer renderer-lib @kind logic */
import type { RoomList } from '@rotp/play-together';
import { createPartReader } from './create-part-reader';
import { createPartSender } from './create-part-sender';
import { ENTRY_KIND } from './play-lobby.constants';
import type { LobbySession } from './play-lobby.type';

const createLobbyList = (session: LobbySession): RoomList & { stop: () => void } => {
  const read = createPartReader();
  const sender = createPartSender(session);
  let ears: Parameters<RoomList['listen']>[0] | null = null;
  let taken = 0;
  let isCaughtUp = false;
  let wasReady = false;

  const hear = (): void => {
    for (const { number, kind, body, from } of session.state.table?.events ?? []) {
      if (number <= taken) continue;
      taken = number;
      if (kind !== ENTRY_KIND) continue;
      const { part, entry } = read(from, body);
      if (part !== null) sender.heard(part);
      if (entry !== undefined) ears?.heard(entry);
    }
  };

  const openToAll = (): void => {
    const { table, isHost } = session.state;
    if (isHost && table !== null && table.kinds.length > 0) session.table.setKeeper({ kinds: [] });
  };

  const follow = (): void => {
    if (ears === null) return;
    hear();
    const isReady = session.state.status === 'joined' && session.state.table?.ready === true;
    if (isReady && !wasReady) {
      openToAll();
      sender.again();
    }
    wasReady = isReady;
    if (!isReady) return;
    if (!isCaughtUp) {
      isCaughtUp = true;
      ears.caughtUp();
    }
    sender.send();
  };
  const stop = session.subscribe(({ type }) => { if (type !== 'live' && type !== 'relay') follow(); });

  return {
    append: (entry) => {
      sender.add(entry);
      follow();
    },
    listen: (listener) => {
      ears = listener;
      follow();
    },
    stop,
  };
};

export { createLobbyList };
