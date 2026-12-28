/* @layer renderer-widgets @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { PadExtra } from '@drizztdourden08/brock-input';
import type { PadExtraKey } from '@app/compounds/PadDrawing';
import type { DisplayPad } from '@app/input-display';
import { EXTRA_NAMES } from './control-name.constants';

const extraKeysOf = ({ hasButton }: DisplayPad, extras: readonly PadExtra[], text: (value: Text) => string): PadExtraKey[] =>
  (hasButton.length === 0 ? [] : extras
    .map(({ id, label, pressed = false }) => ({ id, label: text(EXTRA_NAMES[label] ?? label), pressed }))
    .sort((a, b) => a.label.localeCompare(b.label)));

export { extraKeysOf };
