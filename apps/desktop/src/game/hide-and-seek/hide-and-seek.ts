/* @layer bridge-wasm @kind logic */
import type { AskKind, HideRules } from '@rotp/play-modes';
import { createHideSession } from './create-hide-session';
import type { HideLink } from './hide-link.type';

const createHideAndSeek = () => {
  let session: ReturnType<typeof createHideSession> | null = null;

  const stop = (): void => {
    session?.stop();
    session = null;
  };

  return {
    start: (link: HideLink, me: string): void => {
      stop();
      session = createHideSession(link, me);
    },
    stop,
    open: (rules: HideRules): void => session?.open(rules),
    ask: (want: AskKind): void => session?.ask(want),
  };
};

const hideAndSeek = createHideAndSeek();

export { hideAndSeek };
