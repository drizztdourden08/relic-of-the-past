/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import type { ByteEditProps } from '../RawTab.type';
import { rawChange } from './raw-change';

const useByteSet = ({ block, offset, readOnly, change }: ByteEditProps) => useCallback((value: number): void => {
  const next = readOnly ? null : rawChange(block, offset, value);
  if (next !== null) change(next);
}, [block, offset, readOnly, change]);

export { useByteSet };
