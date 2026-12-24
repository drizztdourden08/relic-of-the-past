/* @layer renderer-components @kind logic */
import { menuReader } from '@rotp/languages';
import type { GlyphReader } from '@rotp/languages';
import type { CellPlace, PackReaders } from '../pack-cells.type';

const cellReaderOf = ({ language, form }: CellPlace, readers: PackReaders): GlyphReader | null => (
  form === undefined ? readers[language] ?? null : menuReader
);

export { cellReaderOf };
