/* @layer renderer-hud @kind hook */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { reduceQuick } from '@rotp/hud';
import type { HudQuickEvent, HudQuickState } from '@rotp/hud';
import type { MenuGame } from '@app/hud/menu-data';
import { dropLayoutMenu } from '../../../behavior/drop-layout-menu';
import { errorText } from '../../../behavior/error-text';
import { performEffect } from '../../../behavior/perform-effect';
import type { QuickEngineInput, QuickRelay } from '../QuickMenuLayer.type';
import { openQuickState } from './open-quick-state';
import { quickMemory } from './quick-memory';

const useQuickEngine = (
  { quick, relay, data, words }: QuickEngineInput,
  game: MenuGame,
): { state: HudQuickState; send: QuickRelay['send'] } => {
  const source = useMemo(() => ({ quick, data, words }), [data, quick, words]);
  const [state, setState] = useState<HudQuickState>(() => openQuickState(source));
  const live = useRef({ state, source, game });

  useEffect(() => { live.current = { state, source, game }; }, [game, source, state]);

  const send = useCallback((event: HudQuickEvent) => {
    const now = live.current;
    try {
      const { state: next, effect } = reduceQuick(now.state, event, now.source);
      live.current = { ...now, state: next };
      if (event.kind === 'release') quickMemory.set(now.source.quick, next);
      setState(next);
      if (effect) performEffect(effect, now.game);
    } catch (e: unknown) {
      dropLayoutMenu(errorText(e));
    }
  }, []);

  useEffect(() => {
    relay.listen(send);
    return () => relay.listen(null);
  }, [relay, send]);

  return { state, send };
};

export { useQuickEngine };
