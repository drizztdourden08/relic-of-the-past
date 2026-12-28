/* @layer site-kit @kind logic */
import type { RunCardContent } from '../RunCard';
import { cardLines } from './card-lines';
import { CARD_INNER, CARD_PADDING, CARD_WIDTH, LABEL_SHARE, LINE_GAP, VALUE_SHARE } from './card-picture.constants';
import type { CardLine, CardPicture, CardTextOp } from './card-picture.type';

const opsOf = (line: CardLine, y: number): CardTextOp[] => {
  const { left, right, size, ink = 'text', rightInk = 'text', face = 'sans', bold = false } = line;
  const start = { text: left, x: CARD_PADDING, y, size, ink, bold, end: false };
  if (right === undefined) return [{ ...start, room: CARD_INNER, face }];
  return [
    { ...start, room: Math.round(CARD_INNER * LABEL_SHARE), face: 'sans' },
    { text: right, x: CARD_WIDTH - CARD_PADDING, y, room: Math.round(CARD_INNER * VALUE_SHARE), size, ink: rightInk, face, bold, end: true },
  ];
};

const cardPicture = (card: RunCardContent): CardPicture => {
  const ops: CardTextOp[] = [];
  let y = CARD_PADDING;
  cardLines(card).forEach((line) => {
    y += line.size;
    ops.push(...opsOf(line, y));
    y += Math.round(line.size * (LINE_GAP - 1));
  });
  return { width: CARD_WIDTH, height: y + CARD_PADDING, ops };
};

export { cardPicture };
