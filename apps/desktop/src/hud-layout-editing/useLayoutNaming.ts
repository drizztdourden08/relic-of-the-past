/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { layoutNameProblem } from '@app/hud/layout-document-io';
import { layoutLabel } from './layout-label';
import type { HudLayout } from '@rotp/hud';
import type { LayoutDraft } from './layout-draft.type';
import type { LayoutNaming, NamingRequest } from './layout-actions.type';

const useLayoutNaming = (draft: LayoutDraft): LayoutNaming => {
  const t = useT();
  const [request, setRequest] = useState<NamingRequest | null>(null);
  const { layouts, renameLayout, saveAs } = draft;
  const current = draft.draft;

  const taken = useMemo(() => layouts.map((layout) => ({ id: layout.id, label: layoutLabel(layout, t) })), [layouts, t]);

  const problemOf = useCallback((name: string) => {
    const problem = layoutNameProblem(name, taken, request?.mode === 'rename' ? request.layout.id : null);
    if (problem === 'empty') return t('hud-editor:name.problem.empty');
    return problem === 'taken' ? t('hud-editor:name.problem.taken') : null;
  }, [request, t, taken]);

  const initialName = useMemo(() => {
    if (request?.mode === 'rename') return request.layout.name;
    if (!request || !current) return '';
    return t('hud-editor:inspector.copy-name', { name: layoutLabel(current, t) });
  }, [current, request, t]);

  const confirm = useCallback((name: string) => {
    const asked = request;
    setRequest(null);
    if (asked?.mode === 'rename') void renameLayout(asked.layout.id, name);
    else if (asked) void saveAs(name);
  }, [renameLayout, request, saveAs]);

  const askSaveAs = useCallback(() => { setRequest({ mode: 'save-as' }); }, []);
  const askRename = useCallback((layout: HudLayout) => { setRequest({ mode: 'rename', layout }); }, []);
  const cancel = useCallback(() => { setRequest(null); }, []);

  return { request, initialName, problemOf, askSaveAs, askRename, confirm, cancel };
};

export { useLayoutNaming };
