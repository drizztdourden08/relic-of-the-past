/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { makePart, partNameFrom, renamePart } from '../part-edits';
import { suggestedName } from './suggested-name';
import type { PartNaming, PartNamingRequest, PartToolsInput } from './part-tools.type';

const usePartNaming = ({ layout, root, step, edits, view }: PartToolsInput) => {
  const t = useT();
  const [request, setRequest] = useState<PartNamingRequest | null>(null);
  const { select } = edits;
  const { follow } = view;
  const { key, doc } = root;
  const { parts } = layout;

  const initialName = useMemo(() => suggestedName(doc, request, t), [doc, request, t]);

  const problemOf = useCallback((text: string) => {
    const name = partNameFrom(text);
    if (!name) return t('hud-editor:part-name.problem.empty');
    const isOwn = request?.mode === 'rename' && request.name === name;
    return !isOwn && Object.hasOwn(parts ?? {}, name) ? t('hud-editor:part-name.problem.taken') : null;
  }, [parts, request, t]);

  const confirm = useCallback((text: string) => {
    const name = partNameFrom(text);
    setRequest(null);
    if (request?.mode === 'make') {
      step(makePart({ rootKey: key, id: request.id, name }));
      select(request.id);
    } else if (request && request.name !== name) {
      step(renamePart(request.name, name));
      follow(request.name, name);
    }
  }, [follow, key, request, select, step]);

  const cancel = useCallback(() => setRequest(null), []);
  const naming: PartNaming = { request, initialName, problemOf, confirm, cancel };
  return { naming, ask: setRequest };
};

export { usePartNaming };
