/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { confirmDelete, useT } from '@drizztdourden08/brock-react';
import { fallbackLayout } from '@app/hud/layout-document-io';
import { askUnsaved } from './ask-unsaved';
import { layoutLabel } from './layout-label';
import { useLayoutNaming } from './useLayoutNaming';
import { useLeaveGuard } from './useLeaveGuard';
import type { HudLayout } from '@rotp/hud';
import type { LayoutDraft } from './layout-draft.type';
import type { LayoutActions } from './layout-actions.type';
import type { EditorSchemes } from './editor-schemes.type';

const useLayoutActions = (draft: LayoutDraft, reassign: EditorSchemes['reassign']): LayoutActions => {
  const t = useT();
  const naming = useLayoutNaming(draft);
  const { askSaveAs } = naming;
  const current = draft.draft;
  const { dirty, save: saveDraft, open: openDraft, deleteLayout } = draft;

  const save = useCallback(async (): Promise<boolean> => {
    if (!current) return false;
    if (!current.builtIn) return Boolean(await saveDraft());
    askSaveAs();
    return false;
  }, [askSaveAs, current, saveDraft]);

  const open = useCallback((layout: HudLayout) => {
    void (async () => {
      if (dirty && !(await askUnsaved(t, save))) return;
      openDraft(layout);
    })();
  }, [dirty, openDraft, save, t]);

  const remove = useCallback((layout: HudLayout) => {
    void (async () => {
      const fallback = fallbackLayout(layout);
      const consequence = t('hud-editor:delete.consequence', { base: layoutLabel(fallback, t) });
      if (!(await confirmDelete({ what: layout.name, consequence }))) return;
      await reassign(layout.id, fallback.id);
      await deleteLayout(layout.id);
    })();
  }, [deleteLayout, reassign, t]);

  const leave = useLeaveGuard({ dirty, save });

  return { naming, save, open, remove, leave };
};

export { useLayoutActions };
