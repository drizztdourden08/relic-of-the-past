/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { insertNode, patchNode, removeNode } from './node-edits';
import { applyDrop } from './drop-intent';
import { insertSite } from './insert-site';
import type { DropIntent } from './drop-intent';
import type { HudLayout, HudNode } from '@rotp/hud';
import type { NodeEdits } from './node-edits.type';

const useNodeEdits = (apply: (change: (doc: HudLayout) => HudLayout) => void, rootKey: string): NodeEdits => {
  const [held, setHeld] = useState<{ rootKey: string; id: string | null }>({ rootKey, id: null });
  const selectedId = held.rootKey === rootKey ? held.id : null;
  const select = useCallback((id: string | null) => setHeld({ rootKey, id }), [rootKey]);

  const targetId = useCallback(
    (doc: HudLayout | null) => (doc ? insertSite(doc, selectedId).parentId || null : null),
    [selectedId],
  );

  const insert = useCallback((node: HudNode) => {
    apply((doc) => {
      const { parentId, at } = insertSite(doc, selectedId);
      return parentId ? insertNode(doc, parentId, node, at) : doc;
    });
    select(node.id);
  }, [apply, select, selectedId]);

  const remove = useCallback((id: string) => {
    apply((doc) => removeNode(doc, id));
    setHeld((current) => (current.id === id ? { ...current, id: null } : current));
  }, [apply]);

  const drop = useCallback((ids: readonly string[], intent: DropIntent) => {
    apply((doc) => applyDrop(doc, ids, intent));
  }, [apply]);

  const patch = useCallback((id: string, next: Partial<HudNode>) => {
    apply((doc) => patchNode(doc, id, next));
  }, [apply]);

  return { selectedId, select, targetId, insert, remove, drop, patch };
};

export { useNodeEdits };
