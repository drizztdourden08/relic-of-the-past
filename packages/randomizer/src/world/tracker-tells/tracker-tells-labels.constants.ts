/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { TrackerTells } from './tracker-tells.type';

const TRACKER_TELLS_LABELS: Readonly<Record<TrackerTells, Text>> = {
  everything: msg('randomizer-world:block.tracker.tells.everything'),
  revealed: msg('randomizer-world:block.tracker.tells.revealed'),
  kinds: msg('randomizer-world:block.tracker.tells.kinds'),
  places: msg('randomizer-world:block.tracker.tells.places'),
  counts: msg('randomizer-world:block.tracker.tells.counts'),
};

export { TRACKER_TELLS_LABELS };
