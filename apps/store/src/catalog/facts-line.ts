/* @layer store-site @kind logic */
import type { KindFacts } from '@rotp/hub-contracts';
import { plural } from '../format-count';

const creditOf = (work: string, author: string): string | null => (author ? `${work} by ${author}` : null);

const spritesLine = (targets: readonly string[], author: string): string | null => {
  const parts = [targets.length > 0 && plural(targets.length, 'sprite', 'sprites'), creditOf('made', author)].filter(Boolean);
  return parts.join(' · ') || null;
};

const factsLine = (facts: KindFacts | null): string | null => {
  if (!facts) return null;
  switch (facts.kind) {
    case 'music': {
      const tracks = plural(facts.trackCount, 'track', 'tracks');
      return facts.soundCount > 0 ? `${tracks} · ${plural(facts.soundCount, 'sound', 'sounds')}` : tracks;
    }
    case 'character': return creditOf('drawn', facts.author);
    case 'language': return `base ${facts.base}`;
    case 'names': return `${plural(facts.count, 'name', 'names')} · ${facts.languages.join(', ')}`;
    case 'hud': return creditOf('made', facts.author);
    case 'sprites': return spritesLine(facts.targets, facts.author);
    default: return null;
  }
};

export { factsLine };
