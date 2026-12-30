/* @layer bridge-wasm @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { SeedTable } from '@rotp/game-core';

const TABLE_NAMES: Readonly<Record<SeedTable, Message>> = {
  items: msg('views-game-session:seedRefused.table.items'),
  shops: msg('views-game-session:seedRefused.table.shops'),
  ponds: msg('views-game-session:seedRefused.table.ponds'),
  minigames: msg('views-game-session:seedRefused.table.minigames'),
  pots: msg('views-game-session:seedRefused.table.pots'),
  entrances: msg('views-game-session:seedRefused.table.entrances'),
  enemies: msg('views-game-session:seedRefused.table.enemies'),
  hints: msg('views-game-session:seedRefused.table.hints'),
  start: msg('views-game-session:seedRefused.table.start'),
  maze: msg('views-game-session:seedRefused.table.maze'),
  dig: msg('views-game-session:seedRefused.table.dig'),
};

const SEED_REFUSED_TOAST_ID = 'seed-table-refused';

export { SEED_REFUSED_TOAST_ID, TABLE_NAMES };
