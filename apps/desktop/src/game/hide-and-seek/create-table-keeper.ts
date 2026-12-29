/* @layer bridge-wasm @kind logic */
import { answerAsk, gameOfTable, noteAway } from '@rotp/play-modes';
import type { HideRules, HideTable } from '@rotp/play-modes';
import { createClock } from './create-clock';
import { HOST_LOST_MS, TABLE_EVERY_MS } from './hide-and-seek.constants';
import type { AskedFor, TableKeeper, ToldTable } from './keeper.type';

const createTableKeeper = (me: string, tellTable: (told: ToldTable) => void): TableKeeper => {
  const clock = createClock();
  let table: HideTable | null = null;
  let toldAt = -Infinity;
  let heardAt = 0;

  const isHost = (): boolean => table?.host === me;
  const isRunning = (): boolean => table !== null && isHost() && gameOfTable(table, clock.now()).end === null;
  const publish = (next: HideTable): void => {
    table = next;
    toldAt = performance.now();
    tellTable({ table: next, now: clock.now() });
  };

  return {
    now: clock.now,
    table: () => table,
    isHost,
    open: (rules: HideRules) => {
      clock.forget();
      publish({ id: crypto.randomUUID(), host: me, setup: { rules, players: [me], seed: crypto.randomUUID() }, events: [], ready: [] });
    },
    answer: ({ from, want, player }: AskedFor) => {
      if (table === null || !isHost()) return;
      const next = answerAsk(table, { from, want, at: clock.now(), ...(player === undefined ? {} : { player }) });
      if (next !== table) publish(next);
    },
    hear: (from, told) => {
      if (isRunning() || told.table.host !== from) return;
      if (table?.id !== told.table.id) clock.forget();
      clock.follow(told.now);
      heardAt = performance.now();
      table = told.table;
    },
    away: (player) => {
      if (table !== null && isHost()) publish(noteAway(table, player, clock.now()));
    },
    tick: () => {
      const at = performance.now();
      if (table === null) return;
      if (isHost() && at - toldAt > TABLE_EVERY_MS) publish(table);
      if (!isHost() && at - heardAt > HOST_LOST_MS) table = null;
    },
  };
};

export { createTableKeeper };
