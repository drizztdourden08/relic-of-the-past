/* @layer bridge-wasm @kind logic */
import { answerAsk, gameOfTable, mayGetPlace, noteAway, packHideMessage, unpackHideMessage } from '@rotp/play-modes';
import type { AskKind, HideNote, HideRules, HideTable } from '@rotp/play-modes';
import type { Pose } from '@rotp/play-together';
import { createClock } from './create-clock';
import { createNames } from './create-names';
import type { HideLink } from './hide-link.type';
import { HELLO_EVERY_MS, HOST_LOST_MS, TABLE_EVERY_MS } from './hide-and-seek.constants';
import type { Keeper, KeeperEvents } from './keeper.type';
import { isTogether } from './is-together';

const createKeeper = (link: HideLink, me: string, events: KeeperEvents): Keeper => {
  const names = createNames();
  const poses = new Map<string, Pose>();
  const clock = createClock();
  let table: HideTable | null = null;
  let toldAt = -Infinity;
  let greetedAt = -Infinity;
  let heardAt = 0;

  const tell = (note: HideNote, to?: string): void => {
    const id = to === undefined ? undefined : names.idOf(to);
    if (to === undefined || id !== undefined) link.send(packHideMessage({ kind: 'note', note }), id);
  };
  const isHost = (): boolean => table?.host === me;
  const publish = (next: HideTable): void => {
    table = next;
    toldAt = performance.now();
    tell({ kind: 'table', table: next, now: clock.now() });
  };
  const answer = (from: string, want: AskKind, player?: string): void => {
    if (table === null || !isHost()) return;
    const next = answerAsk(table, { from, want, at: clock.now(), ...(player === undefined ? {} : { player }) });
    if (next !== table) publish(next);
  };
  const hear = (id: string, from: string, note: HideNote): void => {
    if (note.kind === 'ask') return answer(from, note.want, note.player);
    if (note.kind !== 'table') return events.note(from, note);
    if (isHost() || note.table.host !== from) return undefined;
    if (table === null || table.id !== note.table.id) clock.forget();
    clock.follow(note.now);
    heardAt = performance.now();
    table = note.table;
    return undefined;
  };

  link.listen({
    opened: () => { greetedAt = -Infinity; },
    joined: () => { greetedAt = -Infinity; },
    left: (id) => {
      const name = names.drop(id);
      if (name === undefined) return;
      poses.delete(name);
      if (table !== null && isHost()) publish(noteAway(table, name, clock.now()));
    },
    pose: (id, pose) => {
      const name = names.nameOf(id);
      if (name !== undefined) poses.set(name, pose);
    },
    message: (id, bytes) => {
      const message = unpackHideMessage(bytes);
      if (message?.kind === 'note' && message.note.kind === 'hello') return names.meet(id, message.note.name);
      const from = names.nameOf(id);
      if (message === null || from === undefined) return undefined;
      return message.kind === 'piece' ? events.piece(from, message.bytes) : hear(id, from, message.note);
    },
  });

  link.showPoseTo(() => {
    if (table === null) return 'everybody';
    const game = gameOfTable(table, clock.now());
    if (!game.players.some(({ id }) => id === me)) return 'everybody';
    return game.players.flatMap(({ id }) => {
      const channelId = names.idOf(id);
      const isAllowed = id !== me && mayGetPlace({ game, me, other: id, isSamePlace: isTogether(poses.get(id)) });
      return isAllowed && channelId !== undefined ? [channelId] : [];
    });
  });

  return {
    me,
    now: clock.now,
    table: () => table,
    open: (rules: HideRules) => {
      clock.forget();
      const id = crypto.randomUUID();
      publish({ id, host: me, setup: { rules, players: [me], seed: crypto.randomUUID() }, events: [], ready: [] });
    },
    ask: (want, player) => {
      if (isHost()) answer(me, want, player);
      else tell({ kind: 'ask', want, ...(player === undefined ? {} : { player }) }, table?.host);
    },
    tell,
    sendPiece: (bytes) => link.send(packHideMessage({ kind: 'piece', bytes })),
    poses: () => poses,
    tick: () => {
      const at = performance.now();
      if (at - greetedAt > HELLO_EVERY_MS) {
        greetedAt = at;
        tell({ kind: 'hello', name: me });
      }
      if (table !== null && isHost() && at - toldAt > TABLE_EVERY_MS) publish(table);
      if (table !== null && !isHost() && at - heardAt > HOST_LOST_MS) table = null;
    },
    close: () => link.listen(null),
  };
};

export { createKeeper };
