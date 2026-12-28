/* @layer renderer-components @kind types */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { Size } from '@rotp/hud';
import type { PreviewController } from '../sample-pads';
import type { SAMPLE_HUD } from '../sample-state';

type PreviewStateId = 'game' | 'full' | 'low' | 'no-magic' | 'twenty' | 'all-items' | 'no-items' | 'menu';

interface PreviewShape {
  id: string;
  view: Size;
}

interface PreviewSample {
  counters: typeof SAMPLE_HUD;
  items: readonly number[];
  bottles: readonly number[];
  swordTier: number;
  isEmptyHanded: boolean;
  isMenuOpen: boolean;
}

interface PreviewState {
  id: PreviewStateId;
  label: MessageKey;
  sample: PreviewSample;
}

interface PreviewStates {
  states: readonly PreviewState[];
  current: PreviewState;
}

interface EditorPreview {
  shapeId: string;
  view: Size;
  setShape: (id: string) => void;
  setWidth: (width: number) => void;
  stateId: PreviewStateId;
  states: readonly PreviewState[];
  setState: (id: PreviewStateId) => void;
  sample: PreviewSample;
  isLive: boolean;
  values: Readonly<Record<string, number>>;
  setValues: (values: Readonly<Record<string, number>>) => void;
  mail: number;
  setMail: (mail: number) => void;
  extraArmorPct: number;
  setExtraArmorPct: (percent: number) => void;
  controller: PreviewController;
  setController: (controller: PreviewController) => void;
}

export type { EditorPreview, PreviewSample, PreviewShape, PreviewState, PreviewStateId, PreviewStates };
