/* @layer renderer-components @kind logic */
import { MISSING_COLOR, NAME_MARK } from './palette.constants';
import type { PaletteColors } from './palette.type';

const colorOf = (color: string, palette: PaletteColors): string =>
  (color.startsWith(NAME_MARK) ? palette[color.slice(NAME_MARK.length)] ?? MISSING_COLOR : color);

export { colorOf };
