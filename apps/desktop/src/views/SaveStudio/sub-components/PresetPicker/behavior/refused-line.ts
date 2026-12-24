/* @layer renderer-components @kind logic */
import { getCheck } from '@rotp/game-data';
import type { PresetRefusal } from '@rotp/navigation';
import { checkName } from '@app/game/record-text';
import { dynamicText } from '../../../behavior/dynamic-text';
import { refusalText } from '../../../behavior/refusal-text';
import { REFUSED_LINE_KEY } from '../PresetPicker.constants';
import type { RefusedLine } from '../PresetPicker.type';

const refusedLine = ({ checkId, refusal }: PresetRefusal): RefusedLine => ({
  id: checkId,
  text: dynamicText(REFUSED_LINE_KEY, { name: checkName(getCheck(checkId)), reason: refusalText(refusal) }),
});

export { refusedLine };
