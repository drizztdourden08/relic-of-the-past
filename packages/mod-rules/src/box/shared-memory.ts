/* @layer packages @kind logic */
import type { Engine } from '../engine/engine.type';
import { EXCHANGE_WORDS, GAME_MEMORY_BYTES } from './exchange.constants';
import type { BoxInside, SharedMemory } from './rules-box.type';

const sharedMemory = (engine: Engine, { gameAt, exchangeAt }: BoxInside): (() => SharedMemory) => {
  let buffer: ArrayBufferLike | null = null;
  let shared: SharedMemory = { game: new Uint8Array(), exchange: new Int32Array() };
  return () => {
    if (buffer === engine.memory()) return shared;
    buffer = engine.memory();
    shared = { game: new Uint8Array(buffer, gameAt, GAME_MEMORY_BYTES), exchange: new Int32Array(buffer, exchangeAt, EXCHANGE_WORDS) };
    return shared;
  };
};

export { sharedMemory };
