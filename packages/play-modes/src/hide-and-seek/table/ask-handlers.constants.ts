/* @layer package @kind constants */
import type { HideEvent } from '../game/hide-game.type';
import { gameOfTable } from './game-of-table';
import type { AskHandler, AskKind, HideTable } from './hide-table.type';

const withEvents = (table: HideTable, ...events: readonly HideEvent[]): HideTable => ({ ...table, events: [...table.events, ...events] });

const startNext: AskHandler = (table, { at }) => {
  const { round, end } = gameOfTable(table, at);
  if (end !== null || round.kind === 'hiding' || round.kind === 'seeking') return table;
  const start: HideEvent = { kind: 'start', at };
  return { ...withEvents(table, ...(round.kind === 'over' ? [{ kind: 'next', at } as const, start] : [start])), ready: [] };
};

const byHost = (handle: AskHandler): AskHandler => (table, ask) => (ask.from === table.host ? handle(table, ask) : table);

const byHider = (handle: AskHandler): AskHandler => (table, ask) => (
  gameOfTable(table, ask.at).round.hider === ask.from ? handle(table, ask) : table
);

const noteReady: AskHandler = (table, ask) => {
  const { players, round } = gameOfTable(table, ask.at);
  if (round.kind !== 'over' || table.ready.includes(ask.from)) return table;
  const ready = [...table.ready, ask.from];
  const isEverybody = players.every(({ id, awaySince }) => awaySince !== null || ready.includes(id));
  return isEverybody ? startNext({ ...table, ready }, ask) : { ...table, ready };
};

const ASK_HANDLERS: Readonly<Record<AskKind, AskHandler>> = {
  join: (table, { from: player, at }) => withEvents(table, { kind: 'join', at, player }),
  leave: (table, { from: player, at }) => withEvents(table, { kind: 'leave', at, player }),
  start: byHost(startNext),
  hidden: byHider((table, { at }) => withEvents(table, { kind: 'hidden', at })),
  ready: noteReady,
  stop: byHost((table, { at }) => withEvents(table, { kind: 'stop', at })),
  found: byHider((table, { at, player }) => (player === undefined ? table : withEvents(table, { kind: 'found', at, player }))),
};

export { ASK_HANDLERS };
