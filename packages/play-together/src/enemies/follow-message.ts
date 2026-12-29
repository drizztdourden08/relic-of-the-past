/* @layer shared-together @kind logic */
import { byteReader } from './byte-reader';
import { BLOW_BYTES, KIND, PLAYER_BYTES } from './enemies.constants';
import type { FollowMessage } from './enemies.type';
import { wordBytes } from './word-bytes';

const followMessage = {
  pack: ({ player, blows }: FollowMessage): Uint8Array<ArrayBuffer> =>
    Uint8Array.from([KIND.follow, ...player, blows.length, ...blows.flatMap(({ id, bytes }) => [...wordBytes(id), ...bytes])]),
  unpack: (bytes: Uint8Array): FollowMessage | null => {
    const from = byteReader(bytes);
    if (from.byte() !== KIND.follow) return null;
    const player = from.take(PLAYER_BYTES);
    const blows = Array.from({ length: from.byte() }, () => ({ id: from.word(), bytes: from.take(BLOW_BYTES) }));
    return from.isWhole() ? { player, blows } : null;
  },
};

export { followMessage };
