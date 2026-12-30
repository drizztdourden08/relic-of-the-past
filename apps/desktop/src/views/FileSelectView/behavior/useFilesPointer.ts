/* @layer renderer-hud @kind hook */
import { useMemo, useRef, useState } from 'react';
import type { HTMLAttributes, PointerEvent } from 'react';
import { touchTargetAt } from '@rotp/hud';
import { FINGER_REACH, LINE_KINDS } from '../FileSelectView.constants';
import type { FilesPointerInput } from '../FileSelectView.type';
import { pointAt } from './point-at';

const useFilesPointer = (input: FilesPointerInput): { reacts: boolean; handlers: HTMLAttributes<HTMLElement> } => {
  const live = useRef(input);
  live.current = input;
  const [reacts, setReacts] = useState(false);

  const handlers = useMemo((): HTMLAttributes<HTMLElement> => {
    const idUnder = ({ clientX, clientY, currentTarget, pointerType }: PointerEvent<HTMLElement>): string | null => {
      const { files, placed, scale, open } = live.current;
      if (!open) return null;
      const box = currentTarget.getBoundingClientRect();
      const reach = pointerType === 'touch' ? FINGER_REACH : 0;
      const target = touchTargetAt({
        menu: files, placed, point: { x: (clientX - box.left) / scale, y: (clientY - box.top) / scale }, kinds: LINE_KINDS, reach,
      });
      return target?.kind === 'node' ? target.at : null;
    };
    const act = (id: string | null, presses: boolean): void => {
      const effect = id === null ? null : live.current.effectAt(id);
      if (effect) pointAt(effect, presses, live.current.onNameKey);
    };
    return {
      onPointerMove: (event) => {
        if (event.pointerType === 'touch' || (event.movementX === 0 && event.movementY === 0)) return;
        const id = idUnder(event);
        setReacts(id !== null);
        if (id !== live.current.focus) act(id, false);
      },
      onPointerUp: (event) => {
        if (event.button !== 0) return;
        const id = idUnder(event);
        const effect = id === null ? null : live.current.effectAt(id);
        act(id, event.pointerType !== 'touch' || (effect !== null && effect.do !== 'file-line') || id === live.current.focus);
      },
      onPointerLeave: () => setReacts(false),
      onContextMenu: (event) => event.preventDefault(),
    };
  }, []);

  return { reacts, handlers };
};

export { useFilesPointer };
