/* @layer shared-game @kind logic */
import { POT_SECRET } from '@rotp/game-data';
import type { PotRecord, PotRoom } from '@rotp/game-data';
import type { Rng } from '../../rng';
import { drawShare } from '../setting-pattern';
import { SECRET_OF_CONTENT } from './pot-choices.constants';
import type { PotFind, PotRules } from './pots.type';

const isSpecial = ({ secret }: PotRecord): boolean => secret === POT_SECRET.key || secret === POT_SECRET.switch;

const mayMove = ({ secret, group }: PotRecord, { moves }: PotRules): boolean =>
  group !== null && moves.includes(secret === POT_SECRET.key ? 'key' : 'switch');

const movedSpecials = (pots: readonly PotRecord[], rules: PotRules, rng: Rng): PotFind[] => {
  const specials = pots.filter(isSpecial);
  const taken = new Set(specials.filter((pot) => !mayMove(pot, rules)).map(({ position }) => position));
  return specials.map((pot) => {
    const spots = mayMove(pot, rules) ? pots.filter(({ group, position }) => group === pot.group && !taken.has(position)) : [];
    const { position } = spots.length === 0 ? pot : spots[rng.int(spots.length)] ?? pot;
    taken.add(position);
    return { position, secret: pot.secret };
  });
};

const newSecret = ({ contents }: PotRules, rng: Rng): number => SECRET_OF_CONTENT[drawShare(rng, contents) ?? 'nothing'] ?? POT_SECRET.nothing;

const findsOfRoom = ({ pots }: PotRoom, rules: PotRules, rng: Rng): PotFind[] => {
  const free = pots.filter(({ isFixed }) => !isFixed);
  const specials = new Map(movedSpecials(free, rules, rng).map(({ position, secret }) => [position, secret]));
  const kept = rng.shuffle(free.filter((pot) => !isSpecial(pot)).map(({ secret }) => secret));
  return pots.map(({ position, secret, isFixed }) => {
    if (isFixed) return { position, secret };
    const special = specials.get(position);
    if (special !== undefined) return { position, secret: special };
    return { position, secret: rules.way === 'moved' ? kept.pop() ?? POT_SECRET.nothing : newSecret(rules, rng) };
  });
};

export { findsOfRoom };
