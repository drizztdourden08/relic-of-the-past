/* @layer renderer-hud @kind hook */
import { useCallback, useMemo } from 'react';
import { FRESH_MENU, layoutMenu, menuScope, reduceMenu } from '@rotp/hud';
import type { HudFilesEffect, HudMenuPress, HudMenuState } from '@rotp/hud';
import { filesMenuData } from '@app/file-select';
import { NO_SCOPE } from '../FileSelectView.constants';
import type { FilesEngine, FilesEngineInput, FilesStep } from '../FileSelectView.type';
import { eventOfPress } from './event-of-press';
import { isFilesEffect } from './is-files-effect';

const useFilesEngine = ({ files, view, size, ctx }: FilesEngineInput): FilesEngine => {
  const { words, filledSlots, controls, scope = NO_SCOPE } = ctx;
  const { page } = view;
  const input = useMemo(
    () => ({ data: filesMenuData(view, size, scope), size, words, filledSlots, controls }), [controls, filledSlots, scope, size, view, words],
  );
  const state = useMemo<HudMenuState>(() => ({ ...FRESH_MENU, path: [page] }), [page]);
  const drawn = useMemo(() => layoutMenu(files, state, input), [files, input, state]);
  const numbers = useMemo(() => ({ ...menuScope(state, drawn.view).numbers }), [drawn, state]);

  const effectAt = useCallback((id: string): HudFilesEffect | null => {
    const there = reduceMenu(state, { kind: 'point', at: id }, drawn.view).state;
    const { view: seen } = layoutMenu(files, there, input);
    const { effect } = reduceMenu(there, { kind: 'press', on: 'confirm' }, seen);
    return effect && isFilesEffect(effect) ? effect : null;
  }, [drawn, files, input, state]);

  const press = useCallback((on: HudMenuPress): FilesStep | null => {
    const { state: next, effect } = reduceMenu(state, eventOfPress(on, state, drawn.view), drawn.view);
    if (effect) return isFilesEffect(effect) ? { effect, isMove: false } : null;
    const { effect: under } = reduceMenu(next, { kind: 'press', on: 'confirm' }, layoutMenu(files, next, input).view);
    return under && isFilesEffect(under) ? { effect: under, isMove: true } : null;
  }, [drawn, files, input, state]);

  return { placed: drawn.placed, focus: drawn.view.focused, numbers, input, effectAt, press };
};

export { useFilesEngine };
