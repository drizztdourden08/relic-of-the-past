/* @layer shared-game @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { gbaText } from './gba-texts';
import type { BlockSetting } from '../setting-pattern';

const gbaProblem = ({ common }: BlockSetting): Text | null =>
  (common.technique === 'riddles' && common.riddles !== true ? gbaText('problem.technique') : null);

export { gbaProblem };
