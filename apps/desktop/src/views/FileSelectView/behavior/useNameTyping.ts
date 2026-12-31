/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { isTextInput } from '@rotp/input-mapping';
import { FUNCTION_KEY } from '@app/file-select';
import type { NameKeys } from '../FileSelectView.type';

const useNameTyping = (isActive: boolean, onTyped: NameKeys['onTyped']): void => {
  useEffect(() => {
    if (!isActive) return undefined;
    const onKeyDown = (event: KeyboardEvent): void => {
      const { key, target, ctrlKey, metaKey, altKey } = event;
      const isShortcut = metaKey || ctrlKey !== altKey;
      if (isTextInput(target) || isShortcut || FUNCTION_KEY.test(key)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      onTyped(key);
    };
    window.addEventListener('keydown', onKeyDown, { capture: true });
    return () => window.removeEventListener('keydown', onKeyDown, { capture: true });
  }, [isActive, onTyped]);
};

export { useNameTyping };
