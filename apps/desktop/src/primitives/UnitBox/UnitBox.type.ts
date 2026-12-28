/* @layer renderer-app @kind types */
import type { ReactNode } from 'react';

interface UnitSpot { x: number; y: number }

interface UnitBoxProps {
  w: number;
  h?: number;
  at?: UnitSpot;
  as?: 'div' | 'span';
  className?: string;
  children?: ReactNode;
}

export type { UnitBoxProps };
