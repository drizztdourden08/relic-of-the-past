/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';

interface TargetCardProps {
  name: string;
  detail: string;
  status: string;
  gameArt: ReactNode;
  newArt?: ReactNode;
  replaced?: boolean;
  selected?: boolean;
  onSelect: () => void;
}

export type { TargetCardProps };
