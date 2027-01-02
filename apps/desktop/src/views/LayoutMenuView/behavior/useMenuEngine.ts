/* @layer renderer-hud @kind hook */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { layoutMenu, menuScope, reduceMenu, resolvePress } from '@rotp/hud';
import type { HudMenuLayoutInput, HudMenuPress, HudMenuState } from '@rotp/hud';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { NOTHING_DRAWN } from '../LayoutMenuView.constants';
import type { MenuEngine, MenuEngineInput, MenuEventOf } from '../LayoutMenuView.type';
import { ASSIGNMENT_HOLD_MS } from '@app/input/menu-presses';
import { assignmentKey } from './assignment-key';
import { dropLayoutMenu } from './drop-layout-menu';
import { errorText } from './error-text';
import { holdButtons } from './hold-buttons';
import { keepArrangement } from './keep-arrangement';
import { leaveFor } from './leave-for';
import { menuMemory } from './menu-memory';
import { openMenuState } from './open-menu-state';
import { performEffect } from './perform-effect';
import { zoomOf } from './zoom-of';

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
      const zoomWay = (presses: readonly HudMenuPress[]): number => zoomOf(presses, (on) => resolvePress(on, state, view)?.press.act);
      const assignment = (eventOf: MenuEventOf): string | null => {
        const event = eventOf(state, view);
        return event ? assignmentKey(reduceMenu(state, event, view).effect) : null;
      };
      return { assignment, placed, focus: view.focused, numbers: { ...menuScope(state, view).numbers }, canPress, zoomWay, failure: null };
    } catch (e: unknown) {
      return { ...NOTHING_DRAWN, failure: errorText(e) };
    }
  }, [input, menu, state]);

  useEffect(() => { if (drawn.failure !== null) dropLayoutMenu(drawn.failure); }, [drawn.failure]);

  const send = useCallback((eventOf: MenuEventOf, approval?: string | number) => {
    const now = live.current;
    try {
      const { view } = layoutMenu(menu, now.state, now.input);
      const event = eventOf(now.state, view);
      if (!event) return;
      const { state: next, effect } = reduceMenu(now.state, event, view);
      const target = assignmentKey(effect);
      if (target && approval !== target && !(typeof approval === 'number' && approval >= ASSIGNMENT_HOLD_MS)) return;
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

  const { placed, focus, numbers, canPress, zoomWay, assignment } = drawn;
  return { placed, focus, numbers, canPress, zoomWay, assignment, send };
};

export { useMenuEngine };
