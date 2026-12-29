/* @layer renderer-lib @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { FLOOR_NAMES } from './map-page.constants';

const floorName = (floor: string | undefined, t: I18n['t']): string => {
  const key = floor === undefined ? undefined : FLOOR_NAMES[floor];
  return key ? t(key) : floor ?? '';
};

export { floorName };
