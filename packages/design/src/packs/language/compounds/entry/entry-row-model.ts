/* @layer renderer-components @kind logic */
import { contextFor } from '@rotp/game-data';
import type { DialogueChoice } from '@rotp/game-data';
import type { EntryWords } from './entry-words.type';
import { excerptOf } from './excerpt-of';
import { factsForEntry } from './facts-for-entry';
import type { EntryRowModel, EntryRowParams } from './entry.type';
import { whoOf } from './who-of';

const choiceWords = (choice: DialogueChoice, words: EntryWords): string => {
  const targets = [...new Set(choice.outcomes.map((outcome) => outcome.entry))];
  return targets.length > 0
    ? `-> ${targets.map((entry) => `#${entry}`).join(' / ')}`
    : words.options(choice.options);
};

const choiceDetailWords = (choice: DialogueChoice, words: EntryWords): string => choice.outcomes
  .map(({ option, entry, when }) => words.option({ option, entry, when: when ?? '' }))
  .join('\n');

const entryRowModel = (params: EntryRowParams): EntryRowModel => {
  const { entry, blocks, lineCount, variables, issues, words, highlight } = params;
  const facts = factsForEntry(entry.id);
  const context = contextFor(entry.id);
  const choice = context?.choice;

  return {
    id: entry.id,
    idLabel: `#${String(entry.id).padStart(3, '0')}`,
    who: facts.where.length > 0 ? facts.where : whoOf(facts, words.facts),
    trigger: context ? words.triggers[context.trigger] : '',
    size: words.size(blocks.blocks.length, lineCount),
    choice: choice ? choiceWords(choice, words) : '',
    choiceDetail: choice ? choiceDetailWords(choice, words) : '',
    excerpt: excerptOf(entry.tokens, variables, highlight),
    issues: (issues ?? []).map(words.shortIssue),
  };
};

export { entryRowModel };
