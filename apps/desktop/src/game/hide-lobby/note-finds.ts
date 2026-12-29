/* @layer bridge-wasm @kind logic */
import { gameOfTable } from '@rotp/play-modes';
import type { HideEvent, HideTable } from '@rotp/play-modes';
import type { LobbyFind } from './hide-lobby.type';

const noteFinds = (table: HideTable, now: number, finds: readonly LobbyFind[]): HideTable => {
  const { round } = gameOfTable(table, now);
  if (round.kind !== 'seeking') return table;
  const from = table.events.at(-1)?.at ?? 0;
  const { seekers, found } = round;
  const fresh = finds.filter(({ seeker }) => seekers.includes(seeker) && !found.some(({ player }) => player === seeker));
  if (fresh.length === 0) return table;
  return { ...table, events: [...table.events, ...fresh.map(({ seeker, at }): HideEvent => ({ kind: 'found', at: Math.max(from, at), player: seeker }))] };
};

export { noteFinds };
