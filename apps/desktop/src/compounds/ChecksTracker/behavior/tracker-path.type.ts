/* @layer renderer-components @kind types */
import type { HTMLAttributes } from 'react';

interface TrackerPath {
  prices: Readonly<Record<string, number>>;
  target: string | null;
  onAsk: (checkId: string, isOpen: boolean, tricks: string) => void;
}

interface PathPriceProps {
  path?: TrackerPath;
  checkId: string;
}

type PathPress = Pick<HTMLAttributes<HTMLElement>, 'role' | 'tabIndex' | 'aria-pressed' | 'onClick' | 'onKeyDown'> & {
  'data-path'?: 'shown' | 'offered';
};

export type { PathPress, PathPriceProps, TrackerPath };
