/* @layer renderer-components @kind logic */
import { requiredValues } from '../field-values';
import { EMPTY_REFS } from '../layout-refs';
import { isInputValue, partField } from '../part-inputs';
import type { HudInputKind, HudInputValue } from '@rotp/hud';

const FIELD = 'starter';

const starterInput = (kind: HudInputKind): HudInputValue => {
  const { [FIELD]: value } = requiredValues([partField(FIELD, { kind })], EMPTY_REFS, '');
  return isInputValue(value) ? value : '';
};

export { starterInput };
