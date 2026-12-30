/* @layer renderer-lib @kind logic */
import type { ArchipelagoSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import { NO_LINE_CODE } from './home-link.constants';
import type { Line, LineOpener } from './home-link.type';

const lateSocket = (openLine: LineOpener): ArchipelagoSocket => {
  const heard: { open?: () => void; message?: (text: string) => void; close?: (code: number) => void } = {};
  let line: Line | null = null;
  let isClosed = false;
  let early: (() => void)[] | null = [];

  const end = (code: number): void => {
    line = null;
    heard.close?.(code);
  };

  const inOrder = (tell: () => void): void => {
    if (early === null) tell();
    else early.push(tell);
  };

  const settle = (opened: Line | null): void => {
    if (opened === null || isClosed) {
      opened?.close();
      end(NO_LINE_CODE);
      return;
    }
    line = opened;
    heard.open?.();
    const waiting = early ?? [];
    early = null;
    for (const tell of waiting) tell();
  };

  openLine({
    message: (text) => inOrder(() => heard.message?.(text)),
    close: (code) => inOrder(() => end(code)),
  }).then(settle, () => end(NO_LINE_CODE));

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
