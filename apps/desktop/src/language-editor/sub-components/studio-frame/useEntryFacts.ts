/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { FactsPanelFact, FactsPanelGroup } from '@drizztdourden08/tessera/composites';
import { useT, useText } from '@drizztdourden08/brock-react';
import { contextFor } from '@rotp/game-data';
import type { EntryFactsProps } from '@rotp/design/packs';
import { SHOWN_BY } from './entry-facts.constants';
import { entryNamesOf } from './entry-names-of';
import { entrySpeakerOf } from './entry-speaker-of';

const useEntryFacts = ({ entry, layout, variables }: EntryFactsProps): FactsPanelGroup[] => {
  const t = useT();
  const text = useText();

  return useMemo(() => {
    const shown = SHOWN_BY[contextFor(entry.id)?.trigger ?? 'unknown'];
    const speaker = entrySpeakerOf(entry.id);
    const names = entryNamesOf({ entry, variables });
    const facts: FactsPanelFact[] = [{ label: t('language-names:facts.line'), value: entry.id, mono: true }];

    if (speaker.length > 0) facts.push({ label: t('language-names:facts.who'), value: speaker });
    if (shown !== null) facts.push({ label: t('language-names:facts.shown'), value: text(shown) });
    facts.push(
      { label: t('language-names:facts.boxes'), value: layout.blocks.blocks.length, mono: true },
      { label: t('language-names:facts.rows'), value: layout.lines.length, mono: true },
    );
    if (names.length > 0) facts.push({ label: t('language-names:facts.names'), value: names });
    return [facts];
  }, [t, text, entry, layout, variables]);
};

export { useEntryFacts };
