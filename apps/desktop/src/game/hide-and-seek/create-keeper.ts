/* @layer bridge-wasm @kind logic */
import { packHideMessage, unpackHideMessage } from '@rotp/play-modes';
import type { HideNote } from '@rotp/play-modes';
import type { Pose } from '@rotp/play-together';
import { HELLO_EVERY_MS, POSE_FRESH_MS } from './hide-and-seek.constants';
import type { HeldPose, Keeper, KeeperParts } from './keeper.type';
import { poseAudience } from './pose-audience';

const createKeeper = ({ link, me, events, names, tablesOf, judge }: KeeperParts): Keeper => {
  const heard = new Map<string, HeldPose>();
  let greetedAt = -Infinity;

  const tell = (note: HideNote, to?: string): void => {
    const id = to === undefined ? undefined : names.idOf(to);
    if (to === undefined || id !== undefined) link.send(packHideMessage({ kind: 'note', note }), id);
  };
  const poses = (): Map<string, Pose> => new Map([...heard].filter(([, { heardAt }]) => performance.now() - heardAt < POSE_FRESH_MS).map(([name, { pose }]) => [name, pose]));
  const tables = tablesOf((told) => tell({ kind: 'table', ...told }));
  const hear = (from: string, note: HideNote): void => {
    if (note.kind === 'ask') tables.answer({ ...note, from });
    else if (note.kind === 'table') tables.hear(from, note);
    else events.note(from, note);
  };
  const greetSoon = (): void => { greetedAt = -Infinity; };

  link.listen({
    opened: greetSoon,
    joined: greetSoon,
    left: (id) => {
      const name = names.drop(id);
      if (name === undefined) return;
      heard.delete(name);
      tables.away(name);
    },
    pose: (id, pose) => {
      const name = names.nameOf(id);
      if (name !== undefined) heard.set(name, { pose, heardAt: performance.now() });
    },
    message: (id, bytes) => {
      const message = unpackHideMessage(bytes);
      if (message?.kind === 'note' && message.note.kind === 'hello') return names.meet(id, message.note.name);
      const from = names.nameOf(id);
      if (message === null || from === undefined) return undefined;
      return message.kind === 'piece' ? events.piece(from, message.bytes) : hear(from, message.note);
    },
  });
  link.showPoseTo(() => poseAudience({ me, tables, names, poses: poses() }));

  return {
    me,
    judge,
    now: tables.now,
    table: tables.table,
    open: tables.open,
    ask: (want, player) => {
      if (tables.isHost()) tables.answer({ from: me, want, ...(player === undefined ? {} : { player }) });
      else tell({ kind: 'ask', want, ...(player === undefined ? {} : { player }) }, tables.table()?.host);
    },
    tell,
    sendPiece: (bytes) => link.send(packHideMessage({ kind: 'piece', bytes })),
    poses,
    tick: () => {
      if (performance.now() - greetedAt > HELLO_EVERY_MS) {
        greetedAt = performance.now();
        tell({ kind: 'hello', name: me });
      }
      tables.tick();
    },
    close: () => link.listen(null),
  };
};

export { createKeeper };
