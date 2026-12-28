/* @layer shared-types @kind types */
import type { StreamNotice } from './stream-notice.type';

type PauseOverlay = 'none' | 'manual' | 'controller';

interface OverlaysSlice {
  gameMode: string;
  pause: PauseOverlay;
  pauseMenu: boolean;
  quickMenu: boolean;
  dialogBox: 'original' | 'enhanced';
  titleScreen: 'original' | 'reimagined';
  location: { text: string } | null;
  deliveryQueue: number;
  toasts: readonly StreamNotice[];
}

export type { OverlaysSlice, PauseOverlay };
