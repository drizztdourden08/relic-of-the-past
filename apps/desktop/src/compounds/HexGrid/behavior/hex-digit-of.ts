/* @layer renderer-components @kind logic */
import { HEX_DIGIT, HEX_RADIX } from '../HexGrid.constants';
import type { HexKey } from '../HexGrid.type';

/** The hex digit a key press types, or null for any other key and for a shortcut. */
const hexDigitOf = ({ key, ctrlKey, metaKey, altKey }: HexKey): number | null => {
  if (ctrlKey || metaKey || altKey || !HEX_DIGIT.test(key)) return null;
  return Number.parseInt(key, HEX_RADIX);
};

export { hexDigitOf };
