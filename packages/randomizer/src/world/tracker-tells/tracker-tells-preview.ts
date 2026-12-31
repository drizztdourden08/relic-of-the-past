/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { isTrackerTells } from './is-tracker-tells';
import { TELLS_EVERYTHING } from './tracker-tells.constants';
import { TRACKER_TELLS_HELP } from './tracker-tells-help.constants';
import type { BlockSetting } from '../setting-pattern';

const trackerTellsPreview = ({ common }: BlockSetting): readonly Text[] => {
  const tells = String(common['tells']);
  const level = isTrackerTells(tells) ? tells : TELLS_EVERYTHING;
  return [TRACKER_TELLS_HELP[level], ...(level === TELLS_EVERYTHING ? [] : [msg('randomizer-world:block.tracker.preview.locked')])];
};

export { trackerTellsPreview };
