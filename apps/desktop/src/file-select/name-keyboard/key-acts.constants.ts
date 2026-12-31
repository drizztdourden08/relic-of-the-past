/* @layer renderer-hud @kind constants */
import { nameEntry } from '@rotp/game-core';
import type { FilesView } from '../file-select.type';
import { hasKana } from './has-kana';
import { MARK_KEYS } from './kana-keyboard.constants';
import type { KeyAct } from './key-act.type';
import { markLetter } from './mark-letter';
import { BLANK_WORD, NEXT_KANA_SHIFT, NEXT_SHIFT } from './name-keyboard.constants';

const asks = (act: (view: FilesView) => boolean): KeyAct => (view, keyboard) => {
  act(view);
  return keyboard;
};

const marks = (mark: string): KeyAct => (view, keyboard) => {
  markLetter(view, mark);
  return keyboard;
};

const KEY_ACTS: Readonly<Partial<Record<string, KeyAct>>> = {
  shift: (view, keyboard) => ({ ...keyboard, shift: (hasKana(view) ? NEXT_KANA_SHIFT : NEXT_SHIFT)[keyboard.shift] }),
  ...Object.fromEntries(MARK_KEYS.map(({ id }): [string, KeyAct] => [id, marks(id)])),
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
