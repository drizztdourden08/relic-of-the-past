/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { WAY, WAY_LABEL } from '../setting-blocks/setting-words.constants';
import type { PickField } from '../setting-pattern';

const FIND_WAY_FIELD: PickField = {
  kind: 'pick',
  label: WAY_LABEL,
  of: [WAY.original, { value: 'moved', label: msg('randomizer-world:block.bushes.way.moved') }, WAY.custom],
  start: 'original',
};

export { FIND_WAY_FIELD };
