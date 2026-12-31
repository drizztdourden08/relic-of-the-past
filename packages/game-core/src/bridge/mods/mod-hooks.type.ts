/* @layer packages @kind logic */
type ModHookAnswer = (hook: number, value: number, about: number) => number;

interface ModHooks {
  hooks: number;
  sprites: readonly number[];
  answer: ModHookAnswer;
}

export type { ModHookAnswer, ModHooks };
