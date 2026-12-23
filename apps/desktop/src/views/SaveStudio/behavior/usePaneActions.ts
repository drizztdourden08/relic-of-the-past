/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { StudioActionGroup } from '@app/studio';
import type { PaneActionsParams } from './studio-tab.type';

/** The action row: Presets first, then Undo, Redo, Revert and Save for the draft, then Export. A locked profile cannot change its draft. */
const usePaneActions = ({ found, actions, session, onSave, onPresets }: PaneActionsParams): StudioActionGroup[] => {
  const t = useT();
  const { entry, group } = found;
  const { locked, profile } = group;
  const { busy, exportFile } = actions;
  const { draft, canUndo, canRedo, dirty, pending, undo, redo, revert } = session;
  const hasDraft = draft !== null;

  return useMemo(() => [{
    id: 'presets',
    label: t('save-studio-presets:action'),
    actions: [{ id: 'presets', label: t('save-studio-presets:action'), disabled: locked || !hasDraft, onSelect: onPresets }],
  }, {
    id: 'draft',
    label: t('save-studio-changes:actions.group'),
    actions: [
      { id: 'undo', label: t('save-studio-changes:actions.undo'), disabled: locked || !canUndo, onSelect: undo },
      { id: 'redo', label: t('save-studio-changes:actions.redo'), disabled: locked || !canRedo, onSelect: redo },
      { id: 'revert', label: t('save-studio-changes:actions.revert'), disabled: locked || pending === 0, onSelect: revert },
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
  }], [t, entry, profile.id, locked, busy, exportFile, canUndo, canRedo, dirty, pending, undo, redo, revert, onSave, hasDraft, onPresets]);
};

export { usePaneActions };
