/* @layer renderer-components @kind logic */
import { ROW_WIDTH_PX } from '@rotp/languages';
import type { RowFit } from '@rotp/languages';
import { NEAR_LIMIT_RATIO, NOT_MEASURED } from './entry.constants';
import type { FitWords } from './entry-words.type';
import type { FitChip } from './entry.type';

const widest = (rows: RowFit[]): RowFit =>
  rows.reduce((worst, row) => (row.widthPx > worst.widthPx ? row : worst));

const fitChipOf = (rows: RowFit[], words: FitWords): FitChip => {
  if (rows.length === 0) return NOT_MEASURED;

  const worst = widest(rows);
  const detail = words.widest(worst.widthPx, ROW_WIDTH_PX, worst.row);
  const over = rows.find((row) => row.overflow);

  if (over !== undefined) {
    return {
      label: words.over(over.row, over.widthPx - ROW_WIDTH_PX),
      variant: 'danger',
      detail,
    };
  }
  if (worst.widthPx / ROW_WIDTH_PX >= NEAR_LIMIT_RATIO) {
    return { label: words.tight, variant: 'warning', detail };
  }
  return { label: words.fits, variant: 'success', detail };
};

export { fitChipOf };
