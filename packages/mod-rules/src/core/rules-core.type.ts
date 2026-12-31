/* @layer packages @kind logic */
type ModHookAnswer = (hook: number, value: number, about: number) => number;

interface RulesCore {
  HEAPU8: Uint8Array;
  onModHook?: ModHookAnswer;
  ccall: (name: string, returns: string | null, types: string[], args: unknown[]) => unknown;
}

interface ModHooks {
  hooks: number;
  sprites: readonly number[];
  answer: ModHookAnswer;
}

export type { ModHookAnswer, ModHooks, RulesCore };
