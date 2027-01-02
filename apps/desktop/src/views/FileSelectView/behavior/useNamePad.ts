/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { schemeRuntime, setMenuSinkOpen, setMenuSinkReader } from '@rotp/input-mapping';
import { createMenuReader } from '@app/input/menu-presses';
import type { NameKeys } from '../FileSelectView.type';
import { createPressRepeat } from './create-press-repeat';

const useNamePad = (isActive: boolean, onPress: NameKeys['onPress']): void => {
  useEffect(() => {
    if (!isActive) return undefined;
    const before = schemeRuntime.menuSink.reader;
    setMenuSinkReader(createMenuReader({ navigatePad: true, onTap: ({ presses }) => { presses.some(onPress); }, onHeld: createPressRepeat(onPress) }));
    setMenuSinkOpen(true);
    return () => {
      setMenuSinkOpen(false);
      setMenuSinkReader(before);
    };
  }, [isActive, onPress]);
};

export { useNamePad };
