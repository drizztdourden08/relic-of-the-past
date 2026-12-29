/* @layer bridge-wasm @kind logic */
import { gameOfTable } from '@rotp/play-modes';
import type { HideEvent, HideTable } from '@rotp/play-modes';

const notePresence = (table: HideTable, at: number, isHere: (name: string) => boolean): HideTable => {
  const changed = gameOfTable(table, at).players.flatMap(({ id, awaySince }): HideEvent[] => {
    if (isHere(id) === (awaySince === null)) return [];
    return [{ kind: awaySince === null ? 'lost' : 'back', at, player: id }];
  });
  return changed.length === 0 ? table : { ...table, events: [...table.events, ...changed] };
};

export { notePresence };
