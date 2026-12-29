/* @layer package @kind logic */
import type { PicturePiece, PieceRequest } from './picture.type';

const startOf = (middle: number, length: number, room: number): number => (
  Math.min(Math.max(0, Math.round(middle - length / 2)), room - length)
);

const pieceOfStep = ({ rules, step, screen, spot, link }: PieceRequest): PicturePiece | null => {
  const { kind, around, sizes } = rules.picture;
  if (kind === 'words') return null;
  const size = sizes[step - 1] ?? 'whole';
  if (size === 'whole') return { x: 0, y: 0, width: screen.width, height: screen.height };
  const middle = around === 'link' && link ? link : { x: spot.across * screen.width, y: spot.down * screen.height };
  const width = Math.min(size, screen.width);
  const height = Math.min(size, screen.height);
  return { x: startOf(middle.x, width, screen.width), y: startOf(middle.y, height, screen.height), width, height };
};

export { pieceOfStep };
