/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { HIGH_DIGIT } from '../HexGrid.constants';
import type { HexKey, HexTypingInput, PendingDigit } from '../HexGrid.type';
import { hexDigitOf } from './hex-digit-of';

/** Typing over a byte: the first hex digit waits, the second writes the byte. Any other byte drops the wait. */
const useHexTyping = ({ readOnly, locked, onEdit }: HexTypingInput) => {
  const [pending, setPending] = useState<PendingDigit | null>(null);

  const type = useCallback((offset: number, event: HexKey): boolean => {
    const digit = hexDigitOf(event);
    if (digit === null) return false;
    if (readOnly || locked?.(offset)) return true;
    if (pending?.offset !== offset) {
      setPending({ offset, high: digit });
      return true;
    }
    setPending(null);
    onEdit(offset, pending.high * HIGH_DIGIT + digit);
    return true;
  }, [readOnly, locked, onEdit, pending]);

  const drop = useCallback(() => setPending(null), []);

  return { pending, type, drop };
};

export { useHexTyping };
