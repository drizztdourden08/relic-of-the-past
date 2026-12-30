/* @layer renderer-app @kind logic */
import { recordKey } from '../record-key';
import { CHECK_ARENAS, PLACE_ARENAS, SCREEN_ARENAS } from './arena-names.constants';
import { arenaText } from './arena-text';
import { seedArenasNow } from './seed-arenas-now';
import type { RecordKind } from '../record-text.type';
import type { ArenaName } from './arena-names.type';

const entriesOf = (kind: RecordKind, names: Readonly<Record<string, ArenaName>>): (readonly [string, string])[] =>
  Object.entries(names).map(([id, named]) => [recordKey(kind, id), arenaText(named)]);

const arenaNamesNow = (): readonly (readonly [string, string])[] => (seedArenasNow.get() === undefined ? [] : [
  ...entriesOf('check', CHECK_ARENAS), ...entriesOf('place', PLACE_ARENAS), ...entriesOf('screen', SCREEN_ARENAS),
]);

export { arenaNamesNow };
