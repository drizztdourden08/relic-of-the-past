/* @layer store-site @kind logic */
import type { KindFacts } from '@rotp/hub-contracts';
import { plural } from '../format-count';

const factsLine = (facts: KindFacts | null): string | null => {
  if (!facts) return null;
  switch (facts.kind) {
    case 'music': {
      const tracks = plural(facts.trackCount, 'track', 'tracks');
      return facts.soundCount > 0 ? `${tracks} · ${plural(facts.soundCount, 'sound', 'sounds')}` : tracks;
    }
    case 'character': return facts.author ? `drawn by ${facts.author}` : null;
    case 'language': return `base ${facts.base}`;
    case 'names': return `${plural(facts.count, 'name', 'names')} · ${facts.languages.join(', ')}`;
    case 'hud': return facts.author ? `made by ${facts.author}` : null;
    default: return null;
  }
};

export { factsLine };
