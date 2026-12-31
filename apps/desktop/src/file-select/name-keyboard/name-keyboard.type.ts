/* @layer renderer-hud @kind types */
type KeyboardSide = 'letters' | 'numbers';

type ShiftState = 'off' | 'once' | 'held';

interface KeyboardState { side: KeyboardSide; shift: ShiftState; at: string | null; isTyped: boolean; pending: string }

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

export type { KeyboardState, LetterWords, NameKey, NameKeyboard, ShiftState };
