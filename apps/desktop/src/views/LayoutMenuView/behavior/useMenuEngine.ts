/* @layer renderer-hud @kind hook */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { layoutMenu, menuScope, reduceMenu, resolvePress } from '@rotp/hud';
import type { HudMenuLayoutInput, HudMenuPress, HudMenuState } from '@rotp/hud';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { NOTHING_DRAWN } from '../LayoutMenuView.constants';
import type { MenuEngine, MenuEngineInput, MenuEventOf } from '../LayoutMenuView.type';
import { dropLayoutMenu } from './drop-layout-menu';
import { errorText } from './error-text';
import { holdButtons } from './hold-buttons';
import { keepArrangement } from './keep-arrangement';
import { leaveFor } from './leave-for';
import { menuMemory } from './menu-memory';
import { openMenuState } from './open-menu-state';
import { performEffect } from './perform-effect';

const useMenuEngine = ({ menu, feed, size, ctx }: MenuEngineInput): MenuEngine => {
  const { game, data } = feed;
  const { words, filledSlots, controls } = ctx;
  const [held, setState] = useState<HudMenuState>(() => openMenuState(menu, data));
  const state = useFedCoreStore((s) => s.fed?.menu) ?? held;
  const input = useMemo<HudMenuLayoutInput>(
    () => ({ data, size, words, filledSlots, controls }), [controls, data, filledSlots, size, words],
  );
  const live = useRef({ state, input, game });

  useLayoutEffect(() => { live.current = { state, input, game }; }, [game, input, state]);
  useEffect(() => { menuMemory.set(menu, state); }, [menu, state]);

  const drawn = useMemo(() => {
    try {
      const { placed, view } = layoutMenu(menu, state, input);
      const canPress = (on: HudMenuPress): boolean => on === 'pause' || resolvePress(on, state, view) !== null;
      return { placed, focus: view.focused, numbers: { ...menuScope(state, view).numbers }, canPress, failure: null };
    } catch (e: unknown) {
      return { ...NOTHING_DRAWN, failure: errorText(e) };
    }
  }, [input, menu, state]);

  useEffect(() => { if (drawn.failure !== null) dropLayoutMenu(drawn.failure); }, [drawn.failure]);

  const send = useCallback((eventOf: MenuEventOf) => {
    const now = live.current;
    try {
      const { view } = layoutMenu(menu, now.state, now.input);
      const event = eventOf(now.state, view);
      if (!event) return;
      const { state: next, effect } = reduceMenu(now.state, event, view);
      if (!leaveFor(next.open, effect)) return;
      live.current = { ...now, state: next };
      setState(next);
      keepArrangement(now.state, next);
      if (!effect) return;
      holdButtons(effect);
      performEffect(effect, now.game);
    } catch (e: unknown) {
      dropLayoutMenu(errorText(e));
    }
  }, [menu]);

  const { placed, focus, numbers, canPress } = drawn;
  return { placed, focus, numbers, canPress, send };
};

export { useMenuEngine };
