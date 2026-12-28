/* @layer renderer-lib @kind hook */
import { useSyncExternalStore } from 'react';
import { widgetWindowId } from '@drizztdourden08/brock-react';
import { inputDisplaySource } from './input-display-source';
import type { InputDisplay } from './input-display.type';
import { mirroredInputDisplay } from './mirrored-input-display';

const useInputDisplay = (): InputDisplay => {
  const source = widgetWindowId() === null ? inputDisplaySource : mirroredInputDisplay;
  return useSyncExternalStore(source.subscribe, source.getState);
};

export { useInputDisplay };
