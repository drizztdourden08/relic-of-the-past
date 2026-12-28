/* @layer renderer-components @kind logic */
import { EMPTY_COLOR, ROW_COLORS } from './studio-art.constants';

const paletteRow = (colors: readonly string[], at: number): string[] =>
  Array.from({ length: ROW_COLORS }, (_unused, index) => colors[index - at] ?? EMPTY_COLOR);

export { paletteRow };
