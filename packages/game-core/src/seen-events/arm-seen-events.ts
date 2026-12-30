/* @layer bridge-wasm @kind logic */
import { getModule } from '../wasm-bridge';
import type { SeenEventHandlers } from './seen-events.type';

const armSeenEvents = ({ onSeen, onSaid }: SeenEventHandlers): void => {
  getModule()?.ccall('WasmClearSeenItems', null, [], []);
  Object.assign(window, {
    __onItemSeen: (fireId: number, look: number): void => queueMicrotask(() => onSeen(fireId, look)),
    __onSeedLineSaid: (messageId: number): void => queueMicrotask(() => onSaid(messageId)),
  });
};

export { armSeenEvents };
