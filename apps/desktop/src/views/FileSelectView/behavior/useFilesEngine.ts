/* @layer renderer-hud @kind hook */
import { useCallback, useMemo } from 'react';
import { FRESH_MENU, layoutMenu, menuScope, reduceMenu } from '@rotp/hud';
import type { HudFilesEffect, HudMenuState } from '@rotp/hud';
import { filesMenuData } from '@app/file-select';
import { NO_SCOPE } from '../FileSelectView.constants';
import type { FilesEngine, FilesEngineInput } from '../FileSelectView.type';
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

  return { placed: drawn.placed, focus: drawn.view.focused, numbers, input, effectAt };
};

export { useFilesEngine };
