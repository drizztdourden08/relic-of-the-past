/* @layer shared-game @kind constants */
import type { ArticleKey } from './rules-de.type';

const ARTICLES: Record<string, Partial<Record<ArticleKey, string>>> = {
  nom: { m: 'der', f: 'die', n: 'das', pl: 'die' },
  akk: { m: 'den', f: 'die', n: 'das', pl: 'die' },
  dat: { m: 'dem', f: 'der', n: 'dem' },
  gen: { f: 'der', pl: 'der' },
};

export { ARTICLES };
