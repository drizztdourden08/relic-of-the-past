/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import { siteOf } from '../node-edits';
import { nudgedMargin } from './nudged-margin';
import type { NudgeKeysInput } from './stage-drag.type';

const isOnStage = (target: EventTarget | null): boolean =>
  target === document.body || (target instanceof Element && target.closest('.hud-editor-stage') !== null);

const useNudgeKeys = (input: NudgeKeysInput): void => {
  const api = useRef(input);
  api.current = input;

  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      if (event.ctrlKey || event.metaKey || event.altKey || !isOnStage(event.target)) return;
      const { doc, edits, isPinned } = api.current;
      const site = edits.selectedId ? siteOf(doc, edits.selectedId) : null;
      if (!site?.parent || isPinned(site.node.id)) return;
      const next = nudgedMargin(site.node.margin, event.key, event.shiftKey);
      if (!next) return;
      event.preventDefault();
      edits.patch(site.node.id, next);
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); };
  }, []);
};

export { useNudgeKeys };
