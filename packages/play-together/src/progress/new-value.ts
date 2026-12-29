/* @layer shared-together @kind logic */
import type { Merge, PlaceQuestion } from './progress.type';

const newBits = ({ at, value, record }: PlaceQuestion): number | null => (value & ~record.merged(at)) || null;

const higher = ({ at, value, record }: PlaceQuestion): number | null => (value > record.merged(at) ? value : null);

const climbed = ({ at, value, tally }: PlaceQuestion, isFound: boolean): number | null => {
  const from = isFound ? Math.min(tally.last(at) ?? value, tally.reached(at)) : tally.reached(at);
  return value > from ? value - from : null;
};

const changed = ({ at, value, tally }: PlaceQuestion): number | null => (value - (tally.last(at) ?? value)) || null;

const replaced = ({ at, value, record, tally }: PlaceQuestion): number | null => {
  if (record.latest(at) === null) return value || null;
  return value === (tally.last(at) ?? value) ? null : value;
};

const newValue = (merge: Exclude<Merge, 'own'>, question: PlaceQuestion, isFound: boolean): number | null => {
  switch (merge) {
    case 'either': return newBits(question);
    case 'highest': return higher(question);
    case 'steps': return climbed(question, isFound);
    case 'change': return changed(question);
    case 'latest': return replaced(question);
  }
};

export { newValue };
