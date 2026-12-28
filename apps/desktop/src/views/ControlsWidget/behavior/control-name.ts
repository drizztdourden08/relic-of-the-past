/* @layer renderer-widgets @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { PadLook } from '@app/input/pad-art';
import { PLACE_NAMES, TOP_NAMES, TOP_POSITIONS, WORD_NAMES } from './control-name.constants';

const controlName = (look: PadLook, position: string, label: string): Text => {
  const top = TOP_POSITIONS.findIndex((name) => name === position);
  return TOP_NAMES[look][top] ?? PLACE_NAMES[position] ?? WORD_NAMES[label] ?? label;
};

export { controlName };
