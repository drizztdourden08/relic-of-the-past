/* @layer renderer-components @kind component */
import { memo, useCallback } from 'react';
import { EntryCardCollapsed } from './EntryCardCollapsed';
import { EntryPanel } from './EntryPanel';
import { ReadView } from './ReadView';
import { ENTRY_WORDS } from './entry-words.constants';
import { useEntryRowModel } from './useEntryRowModel';
import { proseOf } from './entry-prose';
import { metaRowsForEntry } from './meta-rows-for-entry';
import type { EntryViewMode } from '../../behavior/language-behavior.type';
import type { EntryListItemProps } from './entry.type';

const EntryListItem = memo((props: EntryListItemProps) => {
  const {
    entry, layout, variables, issues, open, mode, modes, showFacts = true,
    words = ENTRY_WORDS, unsaved = false, highlight = '',
    editor, preview, onOpen, onClose, onModeChange,
  } = props;

  const handleClose = useCallback(() => onClose(entry.id), [entry.id, onClose]);
  const handleMode = useCallback(
    (next: EntryViewMode) => onModeChange(entry.id, next),
    [entry.id, onModeChange],
  );

  const model = useEntryRowModel(props);

  if (!open) {
    return (
      <EntryCardCollapsed
        model={model}
        rows={layout.rows}
        words={words}
        unsaved={unsaved}
        highlight={highlight}
        onOpen={onOpen}
      />
    );
  }

  return (
    <EntryPanel
      idLabel={model.idLabel}
      who={model.who}
      metaRows={showFacts ? metaRowsForEntry(props) : null}
      issues={(issues ?? []).map(words.issue)}
      words={words}
      unsaved={unsaved}
      mode={mode}
      modes={modes}
      onModeChange={handleMode}
      onClose={handleClose}
    >
      {mode === 'edit' ? editor : null}
      {mode === 'preview' ? preview : null}
      {mode === 'read' ? (
        <ReadView
          prose={proseOf(entry.tokens, variables)}
          note={entry.note}
          emptyWords={words.noWords}
          highlight={highlight}
        />
      ) : null}
    </EntryPanel>
  );
});

EntryListItem.displayName = 'EntryListItem';

export { EntryListItem };
