/* @layer package @kind logic */
import type { HideGame } from './hide-game.type';
import { HIDER_CHOICES } from './hider-choices.constants';
import { stillToHide } from './still-to-hide';

const orAll = (some: readonly string[], all: readonly string[]): readonly string[] => (some.length > 0 ? some : all);

const nextHider = (game: HideGame): string | null => {
  const { players, rules, order, results, round, seed } = game;
  const everybody = players.map(({ id }) => id);
  const here = players.filter(({ awaySince }) => awaySince === null).map(({ id }) => id);
  const open = rules.rounds.kind === 'everybody' ? orAll(stillToHide(game), everybody) : everybody;
  const candidates = orAll(open.filter((id) => here.includes(id)), open);
  return HIDER_CHOICES[rules.nextHider]({
    everybody,
    candidates,
    order,
    foundLast: results.at(-1)?.found.map(({ player }) => player) ?? [],
    last: round.hider,
    seed,
    number: results.length + 1,
  });
};

export { nextHider };
