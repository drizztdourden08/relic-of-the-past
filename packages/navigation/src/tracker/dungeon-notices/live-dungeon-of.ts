/* @layer bridge-wasm @kind logic */
import { keyPalaceOf } from '../../key-palace';
import { KEY_DOOR_BITS, NO_LIVE_KEYS, RAM } from './dungeon-notices.constants';
import { wordAt } from './word-at';
import type { DungeonLive, PlayMoment } from './dungeon-notices.type';

const liveDungeonOf = (ramAt: (address: number) => number, moment: PlayMoment): DungeonLive | null => {
  const smallKeys = ramAt(RAM.smallKeys);
  if (moment === 'loading' || smallKeys === NO_LIVE_KEYS) return null;
  return {
    palaceIndex: keyPalaceOf(wordAt(ramAt, RAM.palace)),
    smallKeys,
    roomId: wordAt(ramAt, RAM.room),
    doorBits: moment === 'settled' ? wordAt(ramAt, RAM.doorsOpened) & KEY_DOOR_BITS : 0,
  };
};

export { liveDungeonOf };
