/* @layer renderer-components @kind logic */
import type { RoundLine, RoundLinesRequest } from '../HideRoundLayer.type';
import { clueTexts } from './clue-texts';

const clueLines = (request: RoundLinesRequest): RoundLine[] => {
  const { store: { warmth }, t } = request;
  const [first, ...rest] = clueTexts(request);
  const detail = rest.length > 0 ? { detail: rest.join(', ') } : {};
  const told: RoundLine[] = first === undefined ? [] : [{ id: 'clues', values: { kind: 'place', tone: 'plain', title: first, ...detail } }];
  if (warmth === 'same') return told;
  return [...told, { id: 'warmth', values: { kind: 'place', tone: warmth === 'warmer' ? 'good' : 'warning', title: t(`hide-and-seek:clue.${warmth}`) } }];
};

export { clueLines };
