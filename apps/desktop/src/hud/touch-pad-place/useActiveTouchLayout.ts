/* @layer renderer-hud @kind hook */
import { useMemo, useSyncExternalStore } from 'react';
import { useSettingValue } from '@drizztdourden08/brock-react';
import type { TouchControlsSettings } from '@rotp/features';
import { orientationOf } from '@rotp/input-mapping';
import { useTouchProfileActive } from '@app/input/touch-pad/useTouchProfileActive';
import type { ActiveTouchLayout } from './touch-pad-place.type';

const subscribe = (onChange: () => void): (() => void) => {
  window.addEventListener('resize', onChange);
  return () => window.removeEventListener('resize', onChange);
};

const useActiveTouchLayout = (): ActiveTouchLayout | null => {
  const isActive = useTouchProfileActive();
  const layouts = (useSettingValue('touchControls') as TouchControlsSettings | undefined)?.layouts;
  const width = useSyncExternalStore(subscribe, () => window.innerWidth);
  const height = useSyncExternalStore(subscribe, () => window.innerHeight);

  return useMemo(() => {
    if (!isActive || !layouts) return null;
    const box = { width, height };
    return { box, layout: layouts[orientationOf(box)] };
  }, [height, isActive, layouts, width]);
};

export { useActiveTouchLayout };
