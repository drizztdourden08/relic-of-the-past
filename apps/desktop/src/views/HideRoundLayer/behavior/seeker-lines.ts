/* @layer renderer-components @kind logic */
import { msToNextStep } from '@rotp/play-modes';
import type { RoundLine, RoundLinesRequest } from '../HideRoundLayer.type';
import { clockText } from '@app/hide-draft';
import { clueLines } from './clue-lines';
import { roundClock } from '@app/hide-draft';

const seekerLines = (request: RoundLinesRequest): RoundLine[] => {
  const { game, me, t } = request;
  const { round, rules, now } = game;
  if (round.kind !== 'seeking') return [];
  const mine = round.found.findIndex(({ player }) => player === me);
  if (mine >= 0) {
    const before = round.found[mine - 1];
    const behind = before === undefined
      ? t('hide-and-seek:found.first')
      : t('hide-and-seek:found.behind', { name: before.player, time: clockText((round.found[mine]?.at ?? 0) - before.at) });
    return [{ id: 'found', values: { kind: 'item', tone: 'good', title: t('hide-and-seek:found.title', { place: mine + 1 }), detail: behind } }];
  }
  const next = msToNextStep(rules, now - round.since);
  const bigger = next === null || rules.picture.kind === 'words' ? '' : t('hide-and-seek:round.bigger-in', { time: clockText(next) });
  const title = t('hide-and-seek:round.hides', { name: round.hider, time: roundClock(game) });
  return [{ id: 'now', values: { kind: 'place', tone: 'plain', title, ...(bigger === '' ? {} : { detail: bigger }) } }, ...clueLines(request)];
};

export { seekerLines };
