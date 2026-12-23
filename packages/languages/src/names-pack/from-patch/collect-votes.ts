/* @layer shared-storage @kind logic */
import type { LanguageSet } from '../../messages';
import { entrySightings } from './entry-sightings';
import type { VoteTally, Votes } from './from-patch.type';
import { voteKey } from './vote-key';

const collectVotes = (base: LanguageSet, patched: LanguageSet): VoteTally => {
  const theirs = new Map(patched.dialogue.map((entry) => [entry.id, entry]));
  const votes: Votes = new Map();
  let compared = 0;
  let unread = 0;
  for (const entry of base.dialogue) {
    const other = theirs.get(entry.id);
    if (!other || !entry.tokens.some((token) => token.t === 'ref')) continue;
    compared += 1;
    const sightings = entrySightings(entry, other);
    if (sightings === null) { unread += 1; continue; }
    for (const sighting of sightings) {
      const texts = votes.get(voteKey(sighting)) ?? new Map<string, number>();
      texts.set(sighting.text, (texts.get(sighting.text) ?? 0) + 1);
      votes.set(voteKey(sighting), texts);
    }
  }
  return { votes, compared, unread };
};

export { collectVotes };
