/* @layer renderer-components @kind logic */
import { variableKeyOf } from '../../behavior/variable-key-of';
import { summarizeEntry } from './entry-summary';
import type { BlockDoc, Token, LegacyVariableIndex as VariableIndex } from '@rotp/languages';
import type { EntryWords, FactKey, FactWords } from './entry-words.type';
import type { MetaParams, MetaRow, TriggerFacts } from './entry.type';
import { whoOf } from './who-of';

const blockWords = (doc: BlockDoc, words: FactWords): string => {
  const { blocks } = doc;
  if (blocks.length === 0) return words.none;
  const ends = blocks.map((block) => words.blockEnds[block.ends]).join(', ');
  return `${blocks.length} (${ends})`;
};

const variableWords = (tokens: Token[], index: VariableIndex): string => {
  const keys: string[] = [];
  for (const token of tokens) {
    const key = variableKeyOf(token);
    if (key === null || keys.includes(key)) continue;
    keys.push(key);
  }
  return keys.map((key) => index.get(key)?.label ?? key).join(', ');
};

const rowOf = (key: FactKey, words: FactWords, rest: Omit<MetaRow, 'key' | 'label'>): MetaRow =>
  ({ key, label: words.labels[key], ...rest });

const whoRow = (facts: TriggerFacts, words: FactWords): MetaRow => {
  const who = whoOf(facts, words);
  const native = facts.native === null ? '' : words.native(facts.native);
  const value = [who || words.noRecord, native].filter((part) => part.length > 0).join(' · ');
  return rowOf('who', words, { value, absent: who.length === 0 });
};

const contextRows = (params: MetaParams, words: EntryWords): MetaRow[] => {
  const { facts, context } = params;
  const rows: MetaRow[] = [];
  if (facts.where.length > 0) rows.push(rowOf('where', words.facts, { value: facts.where }));
  if (facts.alsoNames.length > 0) rows.push(rowOf('also', words.facts, { value: facts.alsoNames.join(', '), absent: true }));
  const trigger = context === null ? '' : words.triggers[context.trigger];
  if (trigger.length > 0) rows.push(rowOf('trigger', words.facts, { value: trigger }));
  return rows;
};

const entryMetaRows = (params: MetaParams): MetaRow[] => {
  const { tokens, facts, blocks, lineCount, variables, words } = params;
  const { facts: said } = words;
  const used = variableWords(tokens, variables);
  const contains = summarizeEntry(tokens, said);
  const hasSource = facts.citation.length > 0;

  return [
    whoRow(facts, said),
    ...contextRows(params, words),
    rowOf('source', said, { value: hasSource ? facts.citation : said.noSource, mono: hasSource, absent: !hasSource }),
    rowOf('blocks', said, { value: blockWords(blocks, said), mono: true }),
    rowOf('lines', said, { value: String(lineCount), mono: true }),
    rowOf('variables', said, { value: used || said.none, absent: used.length === 0 }),
    ...(contains.length > 0 ? [rowOf('contains', said, { value: contains.join(' · ') })] : []),
  ];
};

export { entryMetaRows };
