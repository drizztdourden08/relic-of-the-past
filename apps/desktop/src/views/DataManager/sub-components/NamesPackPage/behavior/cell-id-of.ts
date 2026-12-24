/* @layer renderer-components @kind logic */
import type { CellPlace } from '../pack-cells.type';

const cellIdOf = ({ language, key, form }: CellPlace): string => (
  form === undefined ? `${language}:${key}` : `${language}:${key}:${form}`
);

export { cellIdOf };
