/* @layer renderer-other @kind hook */
import { useSyncExternalStore } from 'react';
import { NARROW_WINDOW_QUERY } from './use-wizard-layout.constants';
import type { WizardLayout } from './use-wizard-layout.type';

const subscribe = (onChange: () => void): (() => void) => {
  const query = window.matchMedia(NARROW_WINDOW_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

const isNarrow = (): boolean => window.matchMedia(NARROW_WINDOW_QUERY).matches;

const useWizardLayout = (): WizardLayout => {
  const narrow = useSyncExternalStore(subscribe, isNarrow);
  return { orientation: narrow ? 'horizontal' : 'vertical', compactProgress: narrow, stepperSize: 'sm' };
};

export { useWizardLayout };
