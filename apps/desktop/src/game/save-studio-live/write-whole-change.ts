/* @layer bridge-wasm @kind logic */
import { devMemory } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import type { LiveWrite } from './live.type';

const writeWholeChange = (core: EmscriptenModule, change: readonly LiveWrite[]): void => {
  const written: LiveWrite[] = [];
  try {
    change.forEach((write) => {
      devMemory.write(core, { space: 'save', address: write.offset }, write.after);
      written.push(write);
    });
  } catch (error) {
    written.forEach(({ offset, before }) => devMemory.write(core, { space: 'save', address: offset }, before));
    throw error;
  }
};

export { writeWholeChange };
