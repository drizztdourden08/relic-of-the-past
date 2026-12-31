/* @layer renderer-hud @kind hook */
import { useLayoutEffect } from 'react';
import type { HudMenu } from '@rotp/hud';
import { FRESH_KEYBOARD, hasKana, isNameEmpty, shiftForName, shownFiles } from '@app/file-select';
import type { FilesView } from '@app/file-select';
import { useFileSelectStore } from '@app/stores/file-select-store';
import { declaredDeviceFamily } from '../../HudLayoutView/behavior/declared-family';
import { KEYBOARD_PAGE } from '../FileSelectView.constants';

const useNameKeyboard = (files: HudMenu | null | undefined, view: FilesView | null): FilesView | null => {
  const keyboard = useFileSelectStore((s) => s.keyboard);
  const isModern = useFileSelectStore((s) => s.nameKeyboard === 'modern');
  const hasPage = files?.pages.some(({ id }) => id === KEYBOARD_PAGE) ?? false;
  const isWanted = isModern && hasPage && view?.page === 'name' && !hasKana(view);
  const isEmpty = view === null || isNameEmpty(view.frame);

  useLayoutEffect(() => {
    if (!isWanted) return undefined;
    const { setKeyboard } = useFileSelectStore.getState();
    setKeyboard({ ...FRESH_KEYBOARD, isTyped: declaredDeviceFamily() === 'keyboard' });
    return () => setKeyboard(null);
  }, [isWanted]);

  useLayoutEffect(() => {
    const { keyboard: now, setKeyboard } = useFileSelectStore.getState();
    if (isWanted && now) setKeyboard(shiftForName(now, isEmpty));
  }, [isEmpty, isWanted]);

  return view && shownFiles(view, keyboard);
};

export { useNameKeyboard };
