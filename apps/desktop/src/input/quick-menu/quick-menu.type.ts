/* @layer renderer-lib @kind types */
import type { HudMenuPress } from '@rotp/hud';
import type { ExtraVerbUse, InputSample } from '@rotp/input-mapping';

type QuickStep = 'up' | 'down' | 'left' | 'right';

interface QuickMenuRepeat {
  delay: number;
  every: number;
}

interface QuickMenuListener {
  walks: boolean;
  cancel: HudMenuPress;
  repeat: QuickMenuRepeat;
  onOpen: () => boolean;
  onStep: (step: QuickStep) => void;
  onRelease: () => void;
  onCancel: () => void;
}

interface QuickMenuFrame extends ExtraVerbUse {
  sample: InputSample;
}

type QuickMenuPlay = 'free' | 'walk' | 'held';

interface RepeatingStep {
  step: QuickStep;
  due: number;
}

export type { QuickMenuFrame, QuickMenuListener, QuickMenuPlay, QuickStep, RepeatingStep };
