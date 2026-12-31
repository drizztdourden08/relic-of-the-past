/* @layer renderer-hud @kind hook */
import { useMemo, useRef, useState } from 'react';
import type { HTMLAttributes, PointerEvent } from 'react';
import { FINGER_REACH } from '../FileSelectView.constants';
import type { FilesPointerInput } from '../FileSelectView.type';
import { actOnLine } from './act-on-line';
import { fingerOnLine } from './finger-on-line';
import { lineAt } from './line-at';

const useFilesPointer = (input: FilesPointerInput): { reacts: boolean; handlers: HTMLAttributes<HTMLElement> } => {
  const live = useRef(input);
  live.current = input;
  const [reacts, setReacts] = useState(false);

  const handlers = useMemo((): HTMLAttributes<HTMLElement> => {
    const idUnder = (event: PointerEvent<HTMLElement>): string | null => (
      lineAt(live.current, event.currentTarget.getBoundingClientRect(), event, event.pointerType === 'touch' ? FINGER_REACH : 0)
    );
    return {
      onPointerMove: (event) => {
        if (event.pointerType === 'touch' || (event.movementX === 0 && event.movementY === 0)) return;
        const id = idUnder(event);
        setReacts(id !== null);
        if (id !== live.current.focus) actOnLine(live.current, id, false);
      },
      onPointerUp: (event) => {
        if (event.button !== 0) return;
        const id = idUnder(event);
        if (event.pointerType === 'touch') fingerOnLine(live.current, id);
        else actOnLine(live.current, id, true);
      },
      onPointerLeave: () => setReacts(false),
      onContextMenu: (event) => event.preventDefault(),
    };
  }, []);

  return { reacts, handlers };
};

export { useFilesPointer };
