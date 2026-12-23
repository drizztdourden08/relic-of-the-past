/* @layer renderer-lib @kind types */
import type { InputSample } from '@rotp/input-mapping';
import type { InputBinding, ModernBindings } from '@rotp/game-data';

type QuickStep = 'up' | 'down' | 'left' | 'right';

interface QuickMenuListener {
  walks: boolean;
  onOpen: () => boolean;
  onStep: (step: QuickStep) => void;
  onRelease: () => void;
}

interface QuickMenuFrame {
  sample: InputSample;
  bindings: ModernBindings;
  others: readonly InputBinding[];
}

type QuickMenuPlay = 'free' | 'walk' | 'held';

export type { QuickMenuFrame, QuickMenuListener, QuickMenuPlay, QuickStep };
