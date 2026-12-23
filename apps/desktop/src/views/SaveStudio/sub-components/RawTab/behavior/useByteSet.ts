/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import type { ByteEditProps } from '../RawTab.type';
import { rawChange } from './raw-change';

/** Sets the selected byte of the draft. A read only file, a locked byte and the value already held change nothing. */
const useByteSet = ({ block, offset, readOnly, change }: ByteEditProps) => useCallback((value: number): void => {
  const next = readOnly ? null : rawChange(block, offset, value);
  if (next !== null) change(next);
}, [block, offset, readOnly, change]);

export { useByteSet };
