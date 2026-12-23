/* @layer renderer-other @kind hook */
import { useCallback } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import type { HudLayout } from '@rotp/hud';
import { creditText } from '@app/hud/hud-copy/credit-text';
import { LAYOUT_ABOUT_SEPARATOR } from './hooks.constants';

const useLayoutAbout = (describe?: (layoutId: string) => string | undefined) => {
  const text = useText();
  return useCallback(({ id, credit }: HudLayout): string | undefined => {
    const lines = [describe?.(id), credit && text(creditText(credit))].filter(Boolean);
    return lines.length > 0 ? lines.join(LAYOUT_ABOUT_SEPARATOR) : undefined;
  }, [describe, text]);
};

export { useLayoutAbout };
