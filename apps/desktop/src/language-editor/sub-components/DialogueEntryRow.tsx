/* @layer renderer-components @kind component */
import { memo } from 'react';
import { structuralEntry } from '@rotp/languages';
import { EntryListItem, PreviewView } from '@rotp/design/packs';
import { useEntryRow } from '../behavior/useEntryRow';
import { LineEditor } from './LineEditor';
import { LockedEntryCard } from './LockedEntryCard';
import type { DialogueEntryRowProps } from './DialogueEntryRow.type';

const DialogueEntryRow = memo((props: DialogueEntryRowProps) => {
  const {
    entry, issues, cfg, variableIndex, highlight, words, previewWords, work, open, mode,
    onOpen, onClose, onModeChange, ...shared
  } = props;
  const { glossary, metrics, sheet, text } = shared;
  const { layout, shown } = useEntryRow({ entry, text, work });

  const locked = structuralEntry(entry.id);
  if (locked) return <LockedEntryCard id={entry.id} reason={locked.reason} />;

  return (
    <EntryListItem
      entry={shown}
      layout={layout}
      variables={variableIndex}
      issues={issues}
      open={open}
      mode={mode}
      showFacts={false}
      words={words}
      unsaved={work.tokens !== null}
      highlight={highlight}
      editor={open && mode === 'edit' && cfg !== null ? (
        <LineEditor {...shared} entry={entry} work={work} rows={layout.rows} cfg={cfg} />
      ) : null}
      preview={open && mode === 'preview' ? (
        <PreviewView
          blocks={layout.blocks}
          terms={glossary}
          metrics={metrics}
          sheet={sheet}
          words={previewWords}
        />
      ) : null}
      onOpen={onOpen}
      onClose={onClose}
      onModeChange={onModeChange}
    />
  );
});

DialogueEntryRow.displayName = 'DialogueEntryRow';

export { DialogueEntryRow };
