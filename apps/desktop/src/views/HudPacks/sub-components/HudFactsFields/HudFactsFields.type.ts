/* @layer renderer-components @kind types */
import type { HudPackMeta } from '@rotp/hub-contracts';

type HudFacts = Omit<HudPackMeta, 'id'>;

interface HudFactsFieldsProps {
  facts: HudFacts;
  onChange: (key: keyof HudFacts, value: string) => void;
}

export type { HudFactsFieldsProps };
