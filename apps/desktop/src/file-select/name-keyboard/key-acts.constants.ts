/* @layer renderer-hud @kind constants */
import { nameEntry } from '@rotp/game-core';
import type { FilesView } from '../file-select.type';
import type { KeyAct } from './key-act.type';
import { BLANK_WORD, NEXT_SHIFT } from './name-keyboard.constants';

const asks = (act: (view: FilesView) => boolean): KeyAct => (view, keyboard) => {
  act(view);
  return keyboard;
};

const KEY_ACTS: Readonly<Partial<Record<string, KeyAct>>> = {
  shift: (_view, keyboard) => ({ ...keyboard, shift: NEXT_SHIFT[keyboard.shift] }),
  numbers: (_view, keyboard) => ({
    ...keyboard, side: keyboard.side === 'numbers' ? 'letters' : 'numbers', at: keyboard.at === 'numbers' ? keyboard.at : null,
  }),
  erase: asks(nameEntry.erase),
  space: asks(() => nameEntry.write(BLANK_WORD)),
  left: asks(({ frame }) => nameEntry.moveTo(frame.box - 1)),
  right: asks(({ frame }) => nameEntry.moveTo(frame.box + 1)),
  end: asks(nameEntry.end),
  back: asks(nameEntry.leave),
};

export { KEY_ACTS };
