/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';

interface PictureCard<T extends string> { value: T; label: string; picture: ReactNode; disabled?: boolean }

interface PictureCardsProps<T extends string> {
  label: string;
  cards: readonly PictureCard<T>[];
  chosen: T;
  disabled?: boolean;
  onPick: (value: T) => void;
}

export type { PictureCard, PictureCardsProps };
