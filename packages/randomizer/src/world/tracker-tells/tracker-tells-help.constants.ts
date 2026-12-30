/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { TrackerTells } from './tracker-tells.type';

const TRACKER_TELLS_HELP: Readonly<Record<TrackerTells, Text>> = {
  everything: msg('randomizer-world:block.tracker.tells.everything.help'),
  revealed: msg('randomizer-world:block.tracker.tells.revealed.help'),
  kinds: msg('randomizer-world:block.tracker.tells.kinds.help'),
  places: msg('randomizer-world:block.tracker.tells.places.help'),
  counts: msg('randomizer-world:block.tracker.tells.counts.help'),
};

export { TRACKER_TELLS_HELP };
