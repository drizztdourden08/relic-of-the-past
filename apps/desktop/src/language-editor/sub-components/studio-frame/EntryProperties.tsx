/* @layer renderer-components @kind component */
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Callout, Field, Textarea } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { StudioSection } from '@app/studio';
import { entryIssueText } from './entry-issue-text';
import { useEntryFacts } from './useEntryFacts';
import type { EntryPropertiesProps } from './studio-frame.type';

const EntryProperties = (props: EntryPropertiesProps) => {
  const { selection, readOnly, onNote } = props;
  const { entry, issues = [] } = selection;
  const t = useT();
  const groups = useEntryFacts(selection);

  return (
    <StudioSection title={t('language-editor:entry.properties.title')}>
      <FactsPanel groups={groups} layout="rows" label={t('language-editor:entry.properties.title')} />
      {issues.map((issue) => {
        const text = entryIssueText(t, issue);
        return <Callout key={text} tone="danger">{text}</Callout>;
      })}
      <Field label={t('language-editor:entry.properties.note')} width="full">
        <Textarea
          rows={3}
          resize="vertical"
          value={entry.note ?? ''}
          placeholder={t('language-editor:entry.properties.note-placeholder')}
          disabled={readOnly}
          onChange={(e) => onNote(entry.id, e.target.value)}
        />
      </Field>
    </StudioSection>
  );
};

export { EntryProperties };
