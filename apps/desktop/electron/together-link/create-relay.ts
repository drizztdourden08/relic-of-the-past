/* @layer electron-main @kind logic */
import type { Duplex } from 'node:stream';
import { readFrame } from './read-frame';
import { MAX_MEMBERS, NOTE, OPCODE, TO_ALL, TO_LIST } from './together-link.constants';
import { writeFrame } from './write-frame';

const createRelay = (): { join: (socket: Duplex) => void } => {
  const members = new Map<number, Duplex>();
  const list: { from: number; body: Buffer }[] = [];

  const tell = (to: Duplex | undefined, note: number, from: number, body: Buffer = Buffer.alloc(0)): void => {
    if (to?.writable === true) to.write(writeFrame(Buffer.concat([Buffer.from([note, from]), body])));
  };

  const pass = (from: number, payload: Buffer): void => {
    const to = payload[0] ?? TO_ALL;
    const body = payload.subarray(1);
    if (to === TO_LIST) {
      list.push({ from, body });
      for (const socket of members.values()) tell(socket, NOTE.listed, from, body);
      return;
    }
    if (to !== TO_ALL) return tell(members.get(to), NOTE.message, from, body);
    for (const [id, socket] of members) if (id !== from) tell(socket, NOTE.message, from, body);
  };

  const join = (socket: Duplex): void => {
    const id = Array.from({ length: MAX_MEMBERS }, (_, i) => i).find((i) => !members.has(i));
    if (id === undefined) {
      socket.destroy();
      return;
    }
    let rest: Buffer = Buffer.alloc(0);
    const leave = (): void => {
      if (members.get(id) !== socket) return;
      members.delete(id);
      for (const other of members.values()) tell(other, NOTE.left, id);
    };
    const take = (chunk: Buffer): void => {
      rest = Buffer.concat([rest, chunk]);
      for (let frame = readFrame(rest); frame !== null; frame = readFrame(rest)) {
        rest = rest.subarray(frame.size);
        if (frame.opcode === OPCODE.close) socket.end();
        if (frame.opcode === OPCODE.binary) pass(id, frame.payload);
      }
    };
    for (const other of members.values()) tell(other, NOTE.joined, id);
    members.set(id, socket);
    for (const { from, body } of list) tell(socket, NOTE.listed, from, body);
    tell(socket, NOTE.caughtUp, id);
    socket.on('data', (chunk: Buffer) => {
      try {
        take(chunk);
      } catch {
        socket.destroy();
      }
    });
    socket.on('close', leave);
    socket.on('error', leave);
  };

  return { join };
};

export { createRelay };
