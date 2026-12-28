/* @layer site-kit @kind logic */
import type { RunCardContent } from '../RunCard';
import { BODY_SIZE, CLOCK_SIZE, CODE_SIZE, LABEL_SIZE, TITLE_SIZE } from './card-picture.constants';
import type { CardLine } from './card-picture.type';

const cardLines = (card: RunCardContent): CardLine[] => {
  const { heading, badge, title, clock, facts, chips, codeLabel, code } = card;
  return [
    { left: heading.toUpperCase(), right: badge.toUpperCase(), size: LABEL_SIZE, ink: 'dim', rightInk: 'dim', bold: true },
    ...(title === null ? [] : [{ left: title, size: TITLE_SIZE, bold: true }]),
    ...(clock === null ? [] : [{ left: clock.large, size: CLOCK_SIZE, face: 'mono' as const }, { left: clock.small, size: BODY_SIZE, ink: 'dim' as const, face: 'mono' as const }]),
    ...facts.map((fact) => ({ left: fact.label, right: fact.value, size: BODY_SIZE, ink: 'dim' as const })),
    ...(chips.length === 0 ? [] : [{ left: chips.join(', '), size: BODY_SIZE }]),
    { left: codeLabel, right: code, size: CODE_SIZE, ink: 'dim', rightInk: 'accent', face: 'mono' },
  ];
};

export { cardLines };
