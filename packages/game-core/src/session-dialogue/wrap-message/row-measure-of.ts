/* @layer bridge-wasm @kind logic */
import { isHighlightMarker } from '../../receipt-text/highlight-markup';
import { FALLBACK_WIDTH_PX } from './wrap-message.constants';
import type { RowMeasure } from './row-measure.type';

const rowMeasureOf = (alphabet: readonly string[], widths: Uint8Array): RowMeasure => (text) => {
  let px = 0;
  for (const ch of text) {
    if (isHighlightMarker(ch)) continue;
    px += widths[alphabet.indexOf(ch)] ?? FALLBACK_WIDTH_PX;
  }
  return px;
};

export { rowMeasureOf };
