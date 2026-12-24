/* @layer renderer-components @kind logic */
import type { CellPlace } from '../pack-cells.type';

const cellIdOf = ({ language, key }: CellPlace): string => `${language}:${key}`;

export { cellIdOf };
