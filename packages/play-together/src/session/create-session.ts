/* @layer shared-together @kind logic */
import type { Message } from '../message/message.type';
import { packMessage } from '../message/pack-message';
import { unpackMessage } from '../message/unpack-message';
import { createPlaceMemory } from '../place/create-place-memory';
import type { Place } from '../place/place.type';
import { samePlace } from '../place/same-place';
import { POSE_FLAG } from '../pose/pose.constants';
import type { Pose } from '../pose/pose.type';
import { createSheetBook } from '../sheets/create-sheet-book';
import { sheetHash } from '../sheets/sheet-hash';
import { createPoseSender } from './create-pose-sender';
import { createRoster } from './create-roster';
import type { Member } from './create-roster';
import { GREET_EVERY_MS } from './session.constants';
import type { OtherPlayer, Session, SessionSetup } from './session.type';

/** Everything between one game and the others: what goes out, what comes in, and who is seen where. */
const createSession = ({ channel, name, sheet, isSharedRoom, now }: SessionSetup): Session => {
  const ownSheet = sheet === null ? null : sheetHash(sheet);
  const roster = createRoster();
  const book = createSheetBook();
  const sendPose = createPoseSender((bytes) => channel.send(bytes));
  const ownPlaces = createPlaceMemory();
  let greetedAt = -Infinity;

  const greet = (to?: string): void => channel.send(packMessage({ kind: 'hello', name, sheet: ownSheet }), to);

  const take = (from: string, message: Message): void => {
    if (message.kind === 'sheet') return book.keep(message.bytes);
    if (message.kind === 'want-sheet') {
      if (sheet !== null && message.sheet === ownSheet) channel.send(packMessage({ kind: 'sheet', bytes: sheet }), from);
      return;
    }
    const member = roster.meet(from);
    if (member === null) return;
    if (message.kind === 'pose') member.track.hear(message, now());
    else Object.assign(member, { name: message.name, sheet: message.sheet });
  };

  const wornSheet = (id: string, { sheet: hash }: Member): Uint8Array<ArrayBuffer> | null => {
    if (hash === null) return null;
    if (book.shouldAsk(hash, now())) channel.send(packMessage({ kind: 'want-sheet', sheet: hash }), id);
    return book.find(hash);
  };

  const seen = (places: readonly Place[]): OtherPlayer[] =>
    roster.members().flatMap(([id, member]) => {
      const view = member.track.view(now());
      if (view === null || view.isLoading || view.pose.entries.length === 0) return [];
      if (!places.some((mine) => view.places.some((theirs) => samePlace(mine, theirs, isSharedRoom)))) return [];
      const isBusy = (view.pose.flags & POSE_FLAG.busy) !== 0;
      return [{ id, slot: member.slot, name: member.name, pose: view.pose, isBusy, sheet: wornSheet(id, member) }];
    });

  channel.listen({
    message: (from, bytes) => {
      const message = unpackMessage(bytes);
      if (message !== null) take(from, message);
    },
    joined: greet,
    left: roster.drop,
  });

  return {
    tick: (own: Pose | null) => {
      if (now() - greetedAt > GREET_EVERY_MS) {
        greetedAt = now();
        greet();
      }
      if (own === null) return [];
      sendPose(own, now());
      return seen(ownPlaces(own));
    },
    close: () => channel.close(),
  };
};

export { createSession };
