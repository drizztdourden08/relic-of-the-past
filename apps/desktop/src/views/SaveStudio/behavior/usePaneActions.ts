/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { StudioActionGroup } from '@app/studio';
import type { PaneActionsParams } from './studio-tab.type';

/**
 * The action row: Presets first, then Undo, Redo, Revert and Save for the draft, then Export. A read only
 * draft takes none of them, and no file of a running profile is saved to disk.
 */
const usePaneActions = ({ found, actions, session, onSave, onPresets }: PaneActionsParams): StudioActionGroup[] => {
  const t = useT();
  const { entry, group } = found;
  const { locked, profile } = group;
  const { busy, exportFile } = actions;
  const { draft, readOnly, canUndo, canRedo, dirty, pending, undo, redo, revert } = session;
  const hasDraft = draft !== null;

  return useMemo(() => [{
    id: 'presets',
    label: t('save-studio-presets:action'),
    actions: [{ id: 'presets', label: t('save-studio-presets:action'), disabled: readOnly || !hasDraft, onSelect: onPresets }],
  }, {
    id: 'draft',
    label: t('save-studio-changes:actions.group'),
    actions: [
      { id: 'undo', label: t('save-studio-changes:actions.undo'), disabled: readOnly || !canUndo, onSelect: undo },
      { id: 'redo', label: t('save-studio-changes:actions.redo'), disabled: readOnly || !canRedo, onSelect: redo },
      { id: 'revert', label: t('save-studio-changes:actions.revert'), disabled: readOnly || pending === 0, onSelect: revert },
      {
        id: 'save',
        label: t('save-studio-changes:actions.save'),
        variant: 'primary' as const,
        disabled: locked || busy || !dirty,
        onSelect: onSave,
      },
    ],
  }, {
    id: 'file',
    label: t('save-studio:actions.file'),
    actions: [{
      id: 'export',
      label: t('save-studio:actions.export'),
      disabled: busy || entry.facts === null,
      onSelect: () => exportFile({ profileId: profile.id, slot: entry.slot }, entry.name),
    }],
  }], [t, entry, profile.id, locked, readOnly, busy, exportFile, canUndo, canRedo, dirty, pending, undo, redo, revert, onSave, hasDraft, onPresets]);
};

export { usePaneActions };
