/* @layer bridge-wasm @kind logic */
import { gameOfTable } from '@rotp/play-modes';
import type { TableKeeper } from '../hide-and-seek/keeper.type';
import { JOIN_EVERY_MS } from './hide-lobby.constants';

const createAutoJoin = (me: string, tables: Pick<TableKeeper, 'now' | 'table'>, join: () => void) => {
  let leftTable: string | null = null;
  let askedAt = -Infinity;

  return {
    leave: (): void => { leftTable = tables.table()?.id ?? null; },
    tick: (): void => {
      const table = tables.table();
      if (table === null || table.id === leftTable || performance.now() - askedAt < JOIN_EVERY_MS) return;
      const { players, end } = gameOfTable(table, tables.now());
      if (end !== null || players.some(({ id }) => id === me)) return;
      askedAt = performance.now();
      join();
    },
  };
};

export { createAutoJoin };
