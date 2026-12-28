/* @layer renderer-components @kind logic */
import type { RunCardContent } from '@rotp/design';
import type { SeedCardFacts } from '@rotp/run-record';
import type { RunCardWords, TextOf } from '../RunCardDialog.type';
import { romLabel } from './rom-label';
import { seedOptionFacts } from './seed-option-facts';

const seedCardContent = (facts: SeedCardFacts, words: RunCardWords, text: TextOf): RunCardContent => ({
  heading: words.seedHeading,
  badge: words.badge,
  title: facts.seed.name,
  clock: null,
  facts: [
    ...seedOptionFacts(facts.options, words, text),
    { label: words.app, value: facts.app },
    { label: words.rom, value: romLabel(facts.romSha1) },
  ],
  chips: [],
  codeLabel: words.seedCode,
  code: facts.seedCode,
});

export { seedCardContent };
