/* @layer bridge-wasm @kind types */
import type { PondId } from '../../world/pond/pond-instance.type';

interface SaveCounters {
  soldAt: (shelf: number) => number;
  throwsAt: (pond: PondId) => number;
  minigameItemsAt: (game: number) => number;
  riddlesSolved: () => number;
}

interface CounterCore {
  ccall: (name: string, returnType: string, argTypes: string[], args: unknown[]) => unknown;
}

export type { CounterCore, SaveCounters };
