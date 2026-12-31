/* @layer renderer-hud @kind logic */
import { KANA_END_KEY, KANA_ROWS, KANA_WIDTH, MARKS_AT, MARK_KEY, MARK_KEYS, SIDE_KEY } from './kana-keyboard.constants';
import { KEY_KIND } from './name-keyboard.constants';
import type { KeyboardState, NameKey } from './name-keyboard.type';

const kanaEdgeKeys = ({ side, shift }: KeyboardState): NameKey[] => {
  const key = { letter: '', y: KANA_ROWS, isOn: false };
  const mark = { x: MARKS_AT, wide: MARK_KEY, isOn: false };
  const isKana = side === 'letters';
  const spaceAt = isKana ? SIDE_KEY * 2 : SIDE_KEY;
  const spaceWide = KANA_WIDTH - KANA_END_KEY - spaceAt;
  return [
    ...(isKana ? MARK_KEYS.map((own, y) => ({ ...mark, ...own, y })) : []),
    { ...mark, id: 'erase', letter: '', y: KANA_ROWS - 1, kind: KEY_KIND.erase },
    ...(isKana ? [{ ...key, id: 'shift', kind: KEY_KIND.shift, x: SIDE_KEY, wide: SIDE_KEY, isOn: shift === 'held' }] : []),
    { ...key, id: 'numbers', kind: KEY_KIND.numbers, x: 0, wide: SIDE_KEY },
    { ...key, id: 'space', kind: KEY_KIND.space, x: spaceAt, wide: spaceWide },
    { ...key, id: 'end', kind: KEY_KIND.end, x: KANA_WIDTH - KANA_END_KEY, wide: KANA_END_KEY },
  ];
};

export { kanaEdgeKeys };
