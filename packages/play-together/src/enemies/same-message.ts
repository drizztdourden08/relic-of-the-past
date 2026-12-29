/* @layer shared-together @kind logic */
import { byteReader } from './byte-reader';
import { AHEAD_SHIFT, BLOW_BYTES, KIND, MOMENTS, PLAYER_BYTES } from './enemies.constants';
import type { SameMessage } from './enemies.type';
import { wordBytes } from './word-bytes';

const sameMessage = {
  pack: ({ frame, ahead, proofFrame, proof, moments }: SameMessage): Uint8Array<ArrayBuffer> => Uint8Array.from([
    KIND.same, ...wordBytes(frame), Math.max(0, Math.min(0xff, Math.round(ahead) + AHEAD_SHIFT)), ...wordBytes(proofFrame), ...wordBytes(proof), moments.length,
    ...moments.flatMap(({ player }) => [...player]),
    ...moments.flatMap(({ blows }, back) => blows.flatMap((blow) => [back, ...blow])),
  ]),
  unpack: (bytes: Uint8Array): SameMessage | null => {
    const from = byteReader(bytes);
    if (from.byte() !== KIND.same) return null;
    const [frame, ahead, proofFrame, proof] = [from.word(), from.byte() - AHEAD_SHIFT, from.word(), from.word()];
    const players = Array.from({ length: Math.min(from.byte(), MOMENTS) }, () => from.take(PLAYER_BYTES));
    const blows = players.map((): Uint8Array[] => []);
    while (!from.isDone()) blows[from.byte()]?.push(from.take(BLOW_BYTES));
    return { frame, ahead, proofFrame, proof, moments: players.map((player, back) => ({ player, blows: blows[back] ?? [] })) };
  },
};

export { sameMessage };
