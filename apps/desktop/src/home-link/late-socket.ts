/* @layer renderer-lib @kind logic */
import type { ArchipelagoSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import { NO_LINE_CODE } from './home-link.constants';
import type { Line, LineOpener } from './home-link.type';

const lateSocket = (openLine: LineOpener): ArchipelagoSocket => {
  const heard: { open?: () => void; message?: (text: string) => void; close?: (code: number) => void } = {};
  let line: Line | null = null;
  let isClosed = false;

  const end = (code: number): void => {
    line = null;
    heard.close?.(code);
  };

  const settle = (opened: Line | null): void => {
    if (opened === null || isClosed) {
      opened?.close();
      end(NO_LINE_CODE);
      return;
    }
    line = opened;
    heard.open?.();
  };

  openLine({ message: (text) => heard.message?.(text), close: end }).then(settle, () => end(NO_LINE_CODE));

  return {
    send: (text) => line?.send(text),
    close: () => {
      isClosed = true;
      line?.close();
    },
    onOpen: (listener) => { heard.open = listener; },
    onMessage: (listener) => { heard.message = listener; },
    onClose: (listener) => { heard.close = listener; },
  };
};

export { lateSocket };
