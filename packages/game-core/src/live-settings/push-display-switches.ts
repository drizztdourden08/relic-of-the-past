/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { extraDungeonOn } from '@rotp/features';
import { pushTurboSpeed } from '../turbo';
import type { EmscriptenModule } from '../types';
import { callIfExported } from './call-if-exported';
import { liveHidesOf } from './live-hides-of';

const pushDisplaySwitches = (mod: EmscriptenModule, settings: GameSettings): void => {
  const { hideSpaceBeyondWalls, hudHidden, pauseHidden } = liveHidesOf(settings);
  const switches: readonly (readonly [string, boolean])[] = [
    ['WasmSetDisplayPerf', settings.displayPerfInTitle],
    ['WasmSetHideSpaceBeyondWalls', hideSpaceBeyondWalls],
    ['WasmSetVsync', Boolean(settings.vsync)],
    ['WasmSetHudHidden', hudHidden],
    ['WasmSetPauseHidden', pauseHidden],
    ['WasmSetExtraDungeonEnabled', extraDungeonOn(settings)],
  ];
  for (const [name, on] of switches) callIfExported(() => mod.ccall(name, null, ['number'], [on ? 1 : 0]));
  pushTurboSpeed(settings);
};

export { pushDisplaySwitches };
