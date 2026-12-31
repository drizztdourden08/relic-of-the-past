/* @layer bridge-wasm @kind types */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { SeasonSetting } from '../season-calendar';

type GateScene = Pick<CoreLightFrame, 'stage' | 'area' | 'room'>;

interface SeasonGate {
  pass: (setting: SeasonSetting, scene: GateScene, hours: number) => SeasonSetting;
  shown: (setting: SeasonSetting) => SeasonSetting;
}

export type { GateScene, SeasonGate };
