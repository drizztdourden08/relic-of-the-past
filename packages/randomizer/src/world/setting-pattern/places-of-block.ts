/* @layer shared-game @kind logic */
import { SHARED_PLACE } from './setting-pattern.constants';
import type { SettingBlock, SettingPlace } from './setting-block.type';

/** Every place that has rows: the shared one first, when there is more than one place. */
const placesOfBlock = ({ places }: SettingBlock): readonly SettingPlace[] =>
  (places.length > 1 ? [SHARED_PLACE, ...places] : places);

export { placesOfBlock };
