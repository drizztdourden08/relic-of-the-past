/* @layer bridge-wasm @kind logic */
import { getGameState, getModule, isCoreReady, subscribeGameState } from '@rotp/game-core';
import { size as queueSize } from '../delivery-queue/size';
import { subscribe as subscribeQueue } from '../delivery-queue/subscribe';
import { CORE_READY_RETRY_MS } from './delivery-ready.constants';

const onDeliveryReady = (listener: () => void): (() => void) => {
  let done = false;
  let running = getGameState().status === 'running';
  let queueIdle = queueSize() === 0;
  const unsubscribes: (() => void)[] = [];
  const dispose = (): void => {
    done = true;
    for (const unsubscribe of unsubscribes) unsubscribe();
  };
  const check = (): void => {
    if (done || !running || !queueIdle || getModule() === null) return;
    if (!isCoreReady()) {
      setTimeout(check, CORE_READY_RETRY_MS);
      return;
    }
    dispose();
    listener();
  };
  unsubscribes.push(subscribeGameState((state) => {
    running = state.status === 'running';
    check();
  }));
  unsubscribes.push(subscribeQueue((state) => {
    queueIdle = state.pending.length === 0 && state.delivering === null;
    check();
  }));
  queueMicrotask(check);
  return dispose;
};

export { onDeliveryReady };
