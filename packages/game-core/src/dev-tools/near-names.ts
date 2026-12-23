/* @layer bridge-wasm @kind logic */
import {
  NEAR_EDIT_DISTANCE, NEAR_EDIT_WEIGHT, NEAR_EDIT_WORD_SPAN, NEAR_NAME_LIMIT,
} from './dev-tools.constants';
import { editDistance } from './edit-distance';

const wordsOf = (text: string): string[] =>
  text.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 1);

const isMisspelling = (word: string, other: string): boolean => {
  const allowed = Math.min(NEAR_EDIT_DISTANCE, Math.floor(word.length / NEAR_EDIT_WORD_SPAN));
  if (allowed === 0 || Math.abs(word.length - other.length) > allowed) return false;
  return editDistance(word, other) <= allowed;
};

const scoreOf = (lowered: string, words: readonly string[], candidate: string): number => {
  const text = candidate.toLowerCase();
  const shared = words.filter((word) => text.includes(word));
  const candidateWords = wordsOf(text);
  const misspelt = words.filter(
    (word) => !shared.includes(word) && candidateWords.some((other) => isMisspelling(word, other)),
  );
  return (text.includes(lowered) ? words.length + 1 : 0) + shared.length + misspelt.length * NEAR_EDIT_WEIGHT;
};

const nearNames = (wanted: string, candidates: readonly string[], limit: number = NEAR_NAME_LIMIT): string[] => {
  const lowered = wanted.trim().toLowerCase();
  const words = wordsOf(lowered);
  const scored = candidates
    .map((candidate) => ({ candidate, score: scoreOf(lowered, words, candidate) }))
    .filter((entry) => entry.score > 0);
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((entry) => entry.candidate);
};

export { nearNames };
