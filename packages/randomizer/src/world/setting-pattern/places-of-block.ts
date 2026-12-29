/* @layer shared-game @kind logic */
import { SHARED_PLACE } from './setting-pattern.constants';
import type { SettingBlock, SettingPlace } from './setting-block.type';

const placesOfBlock = ({ places }: SettingBlock): readonly SettingPlace[] =>
  (places.length > 1 ? [SHARED_PLACE, ...places] : places);

export { placesOfBlock };
