/* @layer renderer-components @kind types */
import type { HudNodeContent } from '@app/compounds/HudNodeRenderer';
import type { SAMPLE_HUD } from './sample-state.constants';

type Vitals = HudNodeContent['vitals'];

interface SampleVitalsInput {
  counters: typeof SAMPLE_HUD;
  armor: number;
  extraArmorPct: number;
  bowTier: number;
  heartMode: Vitals['heartMode'];
  showMaxInYellow: boolean;
}

type SampleVitals = Vitals & { extraArmorPct: number };

export type { SampleVitals, SampleVitalsInput };
