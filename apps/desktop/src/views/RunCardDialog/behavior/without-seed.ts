/* @layer renderer-components @kind logic */
import type { RunCardContent } from '@rotp/design';
import { SEED_MASK } from '../RunCardDialog.constants';
import type { SeedLabels } from '../RunCardDialog.type';

const withoutSeed = (card: RunCardContent, { seed, seedCode }: SeedLabels): RunCardContent => ({
  ...card,
  title: null,
  facts: card.facts.map((fact) => ([seed, seedCode].includes(fact.label) ? { ...fact, value: SEED_MASK } : fact)),
  code: card.codeLabel === seedCode ? SEED_MASK : card.code,
});

export { withoutSeed };
