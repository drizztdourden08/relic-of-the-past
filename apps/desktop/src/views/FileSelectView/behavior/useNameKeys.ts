/* @layer renderer-hud @kind hook */
import { useCallback, useRef } from 'react';
import type { HudMenuPress } from '@rotp/hud';
import { actOnKey, typedKey } from '@app/file-select';
import { useFileSelectStore } from '@app/stores/file-select-store';
import type { NameInput, NameKeys } from '../FileSelectView.type';

const useNameKeys = (input: NameInput): NameKeys => {
  const live = useRef(input);
  live.current = input;

  const onKey = useCallback((key: string, presses: boolean): void => {
    const { view } = live.current;
    if (!view.keyboard) return;
    const pointed = { ...view, keyboard: { ...view.keyboard, at: key } };
    useFileSelectStore.getState().setKeyboard(presses ? actOnKey(pointed, key) : pointed.keyboard);
  }, []);

  const onPress = useCallback((on: HudMenuPress): boolean => {
    const { view, engine } = live.current;
    const step = engine.press(on);
    if (!view.keyboard || step?.effect.do !== 'name-key') return false;
    const { key } = step.effect;
    const keyboard = { ...view.keyboard, isTyped: false };
    const next = step.isMove ? { ...keyboard, at: key } : actOnKey({ ...view, keyboard }, key);
    useFileSelectStore.getState().setKeyboard(next);
    return true;
  }, []);

  const onTyped = useCallback((typed: string): void => {
    const { view } = live.current;
    useFileSelectStore.getState().setKeyboard(typedKey(view, typed));
  }, []);

  return { onKey, onPress, onTyped };
};

export { useNameKeys };
