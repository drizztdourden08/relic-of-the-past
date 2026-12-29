/* @layer shared-run @kind logic */
import { checksOf } from './checks-of';
import type { FrameSpan } from './frame-span.type';

const firstDifference = (recorded: Uint32Array, replayed: Uint32Array): FrameSpan | null => {
  const again = checksOf(replayed);
  const rows = checksOf(recorded);
  const at = rows.findIndex(({ hash, frame }, row) => {
    const other = again[row];
    return other === undefined || hash !== other.hash || frame !== other.frame;
  });
  const wrong = rows[at];
  return wrong === undefined ? null : { from: rows[at - 1]?.frame ?? 0, to: wrong.frame };
};

export { firstDifference };
