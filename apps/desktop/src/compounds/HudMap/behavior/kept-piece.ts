/* @layer renderer-hud @kind logic */
import { KEPT_PIECES } from '../HudMap.constants';
import { paintPiece } from './paint-piece';
import { rowsId } from './rows-id';
import type { MapLook, MapPiece, PaintedPiece } from '../HudMap.type';

const kept = new Map<string, PaintedPiece>();

const keptPiece = (piece: MapPiece, look: MapLook): PaintedPiece => {
  const { high, mid, low, step, unseen, edge, focus } = look;
  const key = [piece.key, rowsId(piece.rows), piece.focus === true, high, mid, low, step, unseen, edge, focus].join('|');
  const known = kept.get(key);
  if (known) {
    kept.delete(key);
    kept.set(key, known);
    return known;
  }
  const fresh = paintPiece(piece, look);
  kept.set(key, fresh);
  const [oldest] = kept.keys();
  if (kept.size > KEPT_PIECES && oldest !== undefined) kept.delete(oldest);
  return fresh;
};

export { keptPiece };
