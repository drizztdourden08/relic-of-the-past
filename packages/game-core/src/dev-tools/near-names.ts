/* @layer bridge-wasm @kind logic */
import { NEAR_NAME_LIMIT } from './dev-tools.constants';

const wordsOf = (text: string): string[] =>
  text.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 1);

/** The candidates that contain the wanted text, or share a word with it, best first. */
const nearNames = (wanted: string, candidates: readonly string[], limit: number = NEAR_NAME_LIMIT): string[] => {
  const lowered = wanted.trim().toLowerCase();
  const words = wordsOf(lowered);
  const scored = candidates
    .map((candidate) => {
      const text = candidate.toLowerCase();
      const shared = words.filter((word) => text.includes(word)).length;
      return { candidate, score: (text.includes(lowered) ? words.length + 1 : 0) + shared };
    })
    .filter((entry) => entry.score > 0);
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((entry) => entry.candidate);
};

export { nearNames };
