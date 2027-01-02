/* @layer renderer-lib @kind types */
import type { InputBinding, SnesButton } from '@rotp/game-data';

interface GameButton {
  snesButton: SnesButton;
  binding: InputBinding;
}

export type { GameButton };
