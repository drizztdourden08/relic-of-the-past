/* @layer renderer-app @kind constants */
import { growingSizes } from '@rotp/play-modes';
import type { HideRules, PieceSize } from '@rotp/play-modes';
import type { RuleChoice } from './hide-draft.type';
import { timeText } from './time-text';

const NO_LIMIT = 'none';

const secondsOf = (value: string): number | null => (value === NO_LIMIT ? null : Number(value));

const sizeOf = (value: string): PieceSize => (value === 'whole' ? 'whole' : Number(value));

const withSizes = (rules: HideRules, first: number, last: PieceSize, steps: number): HideRules => ({
  ...rules,
  picture: {
    ...rules.picture,
    sizes: growingSizes(first, last, steps),
    clues: rules.picture.clues.map((clue) => ({ ...clue, step: Math.min(clue.step, steps) })),
  },
});

const firstOf = ({ picture: { sizes } }: HideRules): number => {
  const [first] = sizes;
  return typeof first === 'number' ? first : 16;
};

const lastOf = ({ picture: { sizes } }: HideRules): PieceSize => sizes.at(-1) ?? 'whole';

const RULE_CHOICES: readonly RuleChoice[] = [
  {
    id: 'next-hider', group: 'round', values: ['last-finder', 'random-order', 'same'],
    tell: ({ nextHider }, t) => t(`hide-and-seek:rule.next-hider.${nextHider}`),
    read: ({ nextHider }) => nextHider,
    write: (rules, value) => {
      const nextHider = value as HideRules['nextHider'];
      const isEndless = nextHider === 'same' && rules.rounds.kind === 'everybody';
      return { ...rules, nextHider, ...(isEndless ? { rounds: { kind: 'count', count: 5 } } : {}) };
    },
  },
  {
    id: 'rounds', group: 'round', values: ['everybody', '1', '3', '5', '10', 'points-10', 'points-20'],
    tell: ({ rounds }, t) => {
      if (rounds.kind === 'everybody') return t('hide-and-seek:rule.rounds.everybody');
      return rounds.kind === 'count' ? t('hide-and-seek:rule.rounds.count', { count: rounds.count }) : t('hide-and-seek:rule.rounds.points', { count: rounds.points });
    },
    read: ({ rounds }) => {
      if (rounds.kind === 'everybody') return 'everybody';
      return rounds.kind === 'count' ? String(rounds.count) : `points-${rounds.points}`;
    },
    write: (rules, value) => {
      if (value === 'everybody') return { ...rules, rounds: { kind: 'everybody' }, nextHider: rules.nextHider === 'same' ? 'last-finder' : rules.nextHider };
      return { ...rules, rounds: value.startsWith('points-') ? { kind: 'points', points: Number(value.slice(7)) } : { kind: 'count', count: Number(value) } };
    },
  },
  {
    id: 'hide-seconds', group: 'round', values: ['60', '90', '180', '300', '600', NO_LIMIT],
    tell: ({ hideSeconds }, t) => (hideSeconds === null ? t('hide-and-seek:rule.hide-seconds.none') : timeText(hideSeconds, t)),
    read: ({ hideSeconds }) => String(hideSeconds ?? NO_LIMIT),
    write: (rules, value) => ({ ...rules, hideSeconds: secondsOf(value) }),
  },
  {
    id: 'round-seconds', group: 'round', values: ['180', '360', '900', '1800', NO_LIMIT],
    tell: ({ roundSeconds }, t) => (roundSeconds === null ? t('hide-and-seek:rule.round-seconds.none') : timeText(roundSeconds, t)),
    read: ({ roundSeconds }) => String(roundSeconds ?? NO_LIMIT),
    write: (rules, value) => ({ ...rules, roundSeconds: secondsOf(value) }),
  },
  {
    id: 'picture', group: 'picture', values: ['live', 'still', 'words'],
    tell: ({ picture: { kind } }, t) => t(`hide-and-seek:rule.picture.${kind}`),
    read: ({ picture }) => picture.kind,
    write: (rules, value) => ({ ...rules, picture: { ...rules.picture, kind: value as HideRules['picture']['kind'] } }),
  },
  {
    id: 'around', group: 'picture', values: ['spot', 'link'],
    tell: ({ picture: { around } }, t) => t(`hide-and-seek:rule.around.${around}`),
    read: ({ picture }) => picture.around,
    write: (rules, value) => ({ ...rules, picture: { ...rules.picture, around: value as HideRules['picture']['around'] } }),
  },
  {
    id: 'every', group: 'picture', values: ['10', '15', '30', '60', '120'],
    tell: ({ picture: { everySeconds } }, t) => timeText(everySeconds, t),
    read: ({ picture }) => String(picture.everySeconds),
    write: (rules, value) => ({ ...rules, picture: { ...rules.picture, everySeconds: Number(value) } }),
  },
  {
    id: 'steps', group: 'picture', values: ['1', '4', '6', '8', '12'],
    tell: ({ picture: { sizes } }) => String(sizes.length),
    read: ({ picture }) => String(picture.sizes.length),
    write: (rules, value) => withSizes(rules, firstOf(rules), lastOf(rules), Number(value)),
  },
  {
    id: 'first-size', group: 'picture', values: ['8', '16', '32', '64'],
    tell: (rules) => String(firstOf(rules)),
    read: (rules) => String(firstOf(rules)),
    write: (rules, value) => withSizes(rules, Number(value), lastOf(rules), rules.picture.sizes.length),
  },
  {
    id: 'last-size', group: 'picture', values: ['96', '160', 'whole'],
    tell: (rules, t) => {
      const last = lastOf(rules);
      return last === 'whole' ? t('hide-and-seek:rule.last-size.whole') : String(last);
    },
    read: (rules) => String(lastOf(rules)),
    write: (rules, value) => withSizes(rules, firstOf(rules), sizeOf(value), rules.picture.sizes.length),
  },
  {
    id: 'found', group: 'hider', values: ['touch', 'near-2', 'near-3', 'near-4', 'near-6', 'screen'],
    tell: ({ found: { range, tiles } }, t) => (range === 'near' ? t('hide-and-seek:rule.found.near', { count: tiles }) : t(`hide-and-seek:rule.found.${range}`)),
    read: ({ found }) => (found.range === 'near' ? `near-${found.tiles}` : found.range),
    write: (rules, value) => {
      const [range, tiles] = value.split('-');
      return { ...rules, found: { range: range as HideRules['found']['range'], tiles: tiles === undefined ? rules.found.tiles : Number(tiles) } };
    },
  },
  {
    id: 'hider-moves', group: 'hider', values: ['still', 'screen', 'free'],
    tell: ({ hiderMoves }, t) => t(`hide-and-seek:rule.hider-moves.${hiderMoves}`),
    read: ({ hiderMoves }) => hiderMoves,
    write: (rules, value) => ({ ...rules, hiderMoves: value as HideRules['hiderMoves'] }),
  },
  {
    id: 'enemies', group: 'world', values: ['none', 'harmless', 'normal'],
    tell: ({ enemies }, t) => t(`hide-and-seek:rule.enemies.${enemies}`),
    read: ({ enemies }) => enemies,
    write: (rules, value) => ({ ...rules, enemies: value as HideRules['enemies'] }),
  },
  {
    id: 'finder-points', group: 'points', values: ['place', 'time', 'first'],
    tell: ({ points: { finders } }, t) => t(`hide-and-seek:rule.finder-points.${finders}`),
    read: ({ points }) => points.finders,
    write: (rules, value) => ({ ...rules, points: { ...rules.points, finders: value as HideRules['points']['finders'] } }),
  },
  {
    id: 'hider-points', group: 'points', values: ['minutes', 'never-found'],
    tell: ({ points: { hider } }, t) => t(`hide-and-seek:rule.hider-points.${hider}`),
    read: ({ points }) => points.hider,
    write: (rules, value) => ({ ...rules, points: { ...rules.points, hider: value as HideRules['points']['hider'] } }),
  },
];

export { RULE_CHOICES };
