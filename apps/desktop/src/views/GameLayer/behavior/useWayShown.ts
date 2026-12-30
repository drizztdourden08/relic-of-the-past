/* @layer renderer-components @kind hook */
import { pathOn } from '@app/path-guide';
import type { AppSettings } from '@app/settings.type';
import { usePathGuideStore } from '@app/stores/path-guide-store';

const useWayShown = (settings: AppSettings): boolean => {
  const isSold = usePathGuideStore(({ sold }) => sold !== null);
  return pathOn(settings) || (isSold && !settings.vanillaSafe);
};

export { useWayShown };
