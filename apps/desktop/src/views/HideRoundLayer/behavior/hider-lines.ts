/* @layer renderer-components @kind logic */
import type { RoundLine, RoundLinesRequest } from '../HideRoundLayer.type';
import { roundClock } from '@app/hide-draft';

const groundLine = ({ store: { fault, putBack }, t }: RoundLinesRequest): RoundLine => {
  if (fault !== null) return { id: 'ground', values: { kind: 'place', tone: 'warning', title: t('hide-and-seek:fault.title'), detail: t(`hide-and-seek:fault.${fault}`) } };
  return { id: 'ground', values: { kind: 'place', tone: 'good', title: t('hide-and-seek:fault.none'), ...(putBack > 0 ? { detail: t('hide-and-seek:fault.put-back') } : {}) } };
};

const hiderLines = (request: RoundLinesRequest): RoundLine[] => {
  const { game, store: { close, putBack }, t } = request;
  const { round } = game;
  const clock = roundClock(game);
  if (round.kind === 'hiding') {
    return [{ id: 'now', values: { kind: 'place', tone: 'plain', title: t('hide-and-seek:round.hide-now', { time: clock }), detail: t('hide-and-seek:round.done-hint') } }, groundLine(request)];
  }
  if (round.kind !== 'seeking') return [];
  const found = t('hide-and-seek:round.found-by', { found: round.found.length, all: round.startCount });
  return [
    { id: 'now', values: { kind: 'place', tone: 'plain', title: t('hide-and-seek:round.you-hide', { time: clock }), detail: found } },
    ...(close > 0 ? [{ id: 'close', values: { kind: 'place' as const, tone: 'warning' as const, title: t('hide-and-seek:round.close', { count: close }) } }] : []),
    ...(putBack > 0 ? [{ id: 'back', values: { kind: 'place' as const, tone: 'warning' as const, title: t('hide-and-seek:fault.put-back') } }] : []),
  ];
};

export { hiderLines };
