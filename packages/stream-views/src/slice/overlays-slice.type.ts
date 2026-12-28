/* @layer shared-types @kind types */
import type { ButtonIcon, InputBinding } from '@rotp/game-data';
import type { StreamNotice } from './stream-notice.type';

type PauseOverlay = 'none' | 'manual' | 'controller';

interface SavesHint {
  action: 'tap-load' | 'hold-save' | 'esc-cancel' | 'holding-save';
  binding: InputBinding;
  icon: ButtonIcon | null;
}

interface SavesPicture {
  animating: 'in' | 'out' | null;
  busy: number | null;
  highlightedSlot: number | null;
  holdProgress: number;
  hints: readonly SavesHint[];
  times: readonly number[];
}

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
  saves: SavesPicture | null;
  streamerPanel: boolean;
}

export type { OverlaysSlice, PauseOverlay, SavesHint, SavesPicture };
