/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';

interface PlayAreaNoticeItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface PlayAreaNoticeProps {
  item: PlayAreaNoticeItem;
  duration: number;
  onDismiss: (id: string) => void;
  bare?: boolean;
}

export type { PlayAreaNoticeItem, PlayAreaNoticeProps };
