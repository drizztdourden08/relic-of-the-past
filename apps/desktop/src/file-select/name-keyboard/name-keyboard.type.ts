/* @layer renderer-hud @kind types */
type KeyboardSide = 'letters' | 'numbers';

type ShiftState = 'off' | 'once' | 'held';

type NameKeyId = 'shift' | 'numbers' | 'erase' | 'space' | 'left' | 'right' | 'end' | 'back';

interface KeyboardState { side: KeyboardSide; shift: ShiftState; at: string | null; isTyped: boolean }

interface NameKey {
  id: string;
  kind: number;
  letter: string;
  x: number;
  y: number;
  wide: number;
  isOn: boolean;
}

interface NameKeyboard { keys: readonly NameKey[]; wide: number; tall: number; page: number }

type LetterWords = ReadonlyMap<string, number>;

export type { KeyboardSide, KeyboardState, LetterWords, NameKey, NameKeyId, NameKeyboard, ShiftState };
