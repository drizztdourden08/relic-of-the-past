/* @layer renderer-components @kind logic */
import { BASE_FORM, NUMBER_KEY, PLAYER_NAME_KEY } from '@rotp/languages';
import type { Token, LegacyVariable as Variable } from '@rotp/languages';
import type { NameShape } from './VariablePopover.type';

const tokenForVariable = (variable: Variable, shape: NameShape): Token | null => {
  if (variable.kind !== 'engine') {
    return {
      t: 'ref',
      key: variable.key,
      ...(shape.form === BASE_FORM ? {} : { form: shape.form }),
      ...(shape.casing === null ? {} : { casing: shape.casing }),
    };
  }
  if (variable.key === PLAYER_NAME_KEY) return { t: 'var', name: 'player-name' };
  if (variable.key === NUMBER_KEY) return { t: 'var', name: 'number' };
  return null;
};

export { tokenForVariable };
