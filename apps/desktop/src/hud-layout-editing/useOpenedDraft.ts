/* @layer renderer-components @kind hook */
import { useCallback, useRef } from 'react';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useLayoutDraft } from './useLayoutDraft';
import { useLayoutInUseChoice } from './useLayoutInUseChoice';
import type { HudLayout } from '@rotp/hud';
import type { HudLayoutEditorProps } from '@app/views/HudLayoutEditor/HudLayoutEditor.type';
import type { EditorSchemes } from './editor-schemes.type';

const useOpenedDraft = (
  { layoutId, onCommitted }: HudLayoutEditorProps, schemes: EditorSchemes, refreshGlyphs: () => Promise<unknown>,
) => {
  const liveLayoutId = useHudLayoutStore((s) => s.layoutId);
  const openId = useRef(layoutId ?? liveLayoutId);
  const inUse = useLayoutInUseChoice(schemes);
  const { afterSave } = inUse;

  const committed = useCallback((saved: HudLayout, openedFrom: string | null) => {
    afterSave(saved.id, openedFrom);
    void refreshGlyphs();
    onCommitted?.(saved);
  }, [afterSave, onCommitted, refreshGlyphs]);

  return { draft: useLayoutDraft(openId.current, committed), inUse };
};

export { useOpenedDraft };
