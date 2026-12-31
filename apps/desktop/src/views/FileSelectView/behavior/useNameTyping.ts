/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { isTextInput } from '@rotp/input-mapping';
import { FUNCTION_KEY, typedOfEvent } from '@app/file-select';
import type { NameKeys } from '../FileSelectView.type';

const useNameTyping = (isActive: boolean, onTyped: NameKeys['onTyped']): void => {
  useEffect(() => {
    if (!isActive) return undefined;
    let last = '';
    const onKeyDown = (event: KeyboardEvent): void => {
      const { key, target, ctrlKey, metaKey, altKey } = event;
      const isShortcut = metaKey || ctrlKey !== altKey;
      if (isTextInput(target) || isShortcut || FUNCTION_KEY.test(key)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      last = key;
      if (key !== 'Shift') onTyped(typedOfEvent(event));
    };
    const onKeyUp = ({ key }: KeyboardEvent): void => {
      if (key === 'Shift' && last === 'Shift') onTyped(key);
      last = '';
    };
    window.addEventListener('keydown', onKeyDown, { capture: true });
    window.addEventListener('keyup', onKeyUp, { capture: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown, { capture: true });
      window.removeEventListener('keyup', onKeyUp, { capture: true });
    };
  }, [isActive, onTyped]);
};

export { useNameTyping };
