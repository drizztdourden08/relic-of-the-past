/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { TRAP_CHOICES } from './trap-choices.constants';
import { trapFieldShown } from './trap-field-shown';
import type { BlockSetting } from '../setting-pattern';
import type { TrapKind } from './traps.type';

const trapProblem = ({ common }: BlockSetting): Text | null => {
  const every = TRAP_CHOICES.map(({ value }) => value as TrapKind);
  return trapFieldShown.hasTraps(common) && !trapFieldShown.hasKind(every)(common) ? msg('randomizer-world:block.traps.problem.none') : null;
};

export { trapProblem };
