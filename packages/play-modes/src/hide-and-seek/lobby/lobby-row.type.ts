/* @layer package @kind types */
import type { HideTable } from '../table/hide-table.type';

interface LobbyRow {
  kind: string;
  body: unknown;
  at: number;
}

type UnsentRow = Pick<LobbyRow, 'kind' | 'body'>;

interface LobbyTable {
  table: HideTable;
  openedAt: number;
}

interface SetupOption {
  name: string;
  value: string | number | boolean;
}

export type { LobbyRow, LobbyTable, UnsentRow, SetupOption };
