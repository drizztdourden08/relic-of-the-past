/* @layer bridge-wasm @kind logic */
import type { AskKind, HideRules } from '@rotp/play-modes';
import { createHideSession } from './create-hide-session';
import type { MakeKeeper } from './keeper.type';

const createHideAndSeek = () => {
  let session: ReturnType<typeof createHideSession> | null = null;

  const stop = (isLeaving = true): void => {
    session?.stop(isLeaving);
    session = null;
  };

  return {
    start: (makeKeeper: MakeKeeper, me: string): void => {
      stop();
      session = createHideSession(makeKeeper, me);
    },
    stop,
    open: (rules: HideRules): void => session?.open(rules),
    ask: (want: AskKind): void => session?.ask(want),
  };
};

const hideAndSeek = createHideAndSeek();

export { hideAndSeek };
