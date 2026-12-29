/* @layer renderer-lib @kind logic */
import { partsOf } from './parts-of';
import { ENTRY_KIND } from './play-lobby.constants';
import type { EntryPart, LobbySession, WaitingPart } from './play-lobby.type';

const createPartSender = (session: LobbySession) => {
  let waiting: WaitingPart[] = [];

  return {
    add: (entry: unknown): void => { waiting.push(...partsOf(entry).map((part) => ({ part, isSent: false }))); },
    heard: ({ key, at }: EntryPart): void => { waiting = waiting.filter(({ part }) => part.key !== key || part.at !== at); },
    again: (): void => { waiting = waiting.map(({ part }) => ({ part, isSent: false })); },
    send: (): void => {
      if ((session.state.table?.kinds.length ?? 0) > 0) return;
      for (const one of waiting) {
        if (!one.isSent) one.isSent = session.table.append(ENTRY_KIND, { ...one.part });
        if (!one.isSent) return;
      }
    },
  };
};

export { createPartSender };
