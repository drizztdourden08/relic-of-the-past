/* @layer renderer-lib @kind logic */
import { computeBitmask, buildInputSample, edgeBaseline, heldBackMask, heldBackPresses, schemeRuntime, menuEdges, menuShadowedSlots, readFunctionMask, remapForScheme, KEEP_EQUIPPED_ITEM, NEUTRAL_MASK, NO_FUNCTIONS, NO_SHADOW, NO_SLOTS } from '@rotp/input-mapping';
import { guardChord } from './chord-guard';
import { functionBindings } from './function-bindings';
import { ownsHudItem } from './item-ownership';
import { itemPressMask } from './item-press';
import { routeQuickMenu } from './quick-menu';
import { setActiveItem } from '@rotp/game-core';
import type { SchemeRuntime, InputSample, FunctionMask } from '@rotp/input-mapping';
import type { ModernBindings } from '@rotp/game-data';
import type { InputManager } from '@app/input/input-manager/input-manager';

import { SDL_BUTTON, SNES_BUTTON_BITS } from '@rotp/game-data';
import { isFileSelect } from '@app/file-select/is-file-select';
import { useGameUIStore } from '@app/stores/game-ui-store';

const menuDpad = [
  [SDL_BUTTON.DPAD_UP, SNES_BUTTON_BITS.Up], [SDL_BUTTON.DPAD_DOWN, SNES_BUTTON_BITS.Down],
  [SDL_BUTTON.DPAD_LEFT, SNES_BUTTON_BITS.Left], [SDL_BUTTON.DPAD_RIGHT, SNES_BUTTON_BITS.Right],
] as const;

const sampleOf = (m: InputManager): InputSample =>
  buildInputSample(m.allPressedKeys, m.hidStates, m.allowed);

const modernActive = (runtime: SchemeRuntime): boolean =>
  runtime.scheme === 'modern' && runtime.bindings !== null;

const readLens = (runtime: SchemeRuntime): ModernBindings | null => {
  if (modernActive(runtime) && runtime.bindings) return runtime.bindings;
  const core = runtime.core ?? runtime.bindings?.core ?? null;
  return core ? { core, slots: NO_SLOTS } : null;
};

const routeToMenu = (m: InputManager, runtime: SchemeRuntime): void => {
  const lens = readLens(runtime);
  const sample = sampleOf(m);
  const { reader, capturing, push } = runtime.menuSink;
  const pressed = lens ? readFunctionMask(sample, lens) : NO_FUNCTIONS;
  const fresh = runtime.reseedPrev;
  const before = edgeBaseline(pressed);
  if (reader) reader({ sample, lens, fresh, others: functionBindings(m.getFunctionMappings()) });
  else push(menuEdges(pressed, before, lens ? menuShadowedSlots(lens, capturing) : NO_SHADOW));
  m.setInputFn?.(NEUTRAL_MASK);
  runtime.prev = pressed;
};

const playPresses = (m: InputManager, bindings: ModernBindings): FunctionMask => {
  const sample = sampleOf(m);
  const pressed = guardChord(heldBackPresses(readFunctionMask(sample, bindings)), bindings);
  const others = functionBindings(m.getFunctionMappings());
  const play = routeQuickMenu({ sample, bindings, scheme: schemeRuntime.assignments, others });
  if (play === 'free') return pressed;
  return play === 'walk' ? { ...NO_FUNCTIONS, dpad: pressed.dpad } : NO_FUNCTIONS;
};

const routeModern = (m: InputManager, runtime: SchemeRuntime, bindings: ModernBindings): void => {
  const pressed = playPresses(m, bindings);
  const { mask, activeItem } = remapForScheme({
    scheme: 'modern',
    classicMask: 0,
    pressed,
    assignments: runtime.assignments,
    mapOnSelect: runtime.mapOnSelect,
    ownsItem: ownsHudItem,
  });
  if (activeItem !== KEEP_EQUIPPED_ITEM) setActiveItem(activeItem);
  m.setInputFn?.(mask | itemPressMask());
  runtime.prev = pressed;
};

const routeClassic = (m: InputManager, runtime: SchemeRuntime): void => {
  const { mask } = remapForScheme({
    scheme: 'classic',
    classicMask: heldBackMask(computeBitmask(m)),
    pressed: NO_FUNCTIONS,
    assignments: runtime.assignments,
    mapOnSelect: runtime.mapOnSelect,
    ownsItem: ownsHudItem,
  });
  m.setInputFn?.(mask | itemPressMask());
};

const routeFileOrDeathMenu = (m: InputManager, runtime: SchemeRuntime): boolean => {
  const { gameMode, mode } = useGameUIStore.getState();
  if (isFileSelect(gameMode.mainModule) || (mode === 'game_over' && gameMode.subModule === 9)) {
    const sample = sampleOf(m);
    const directions = menuDpad.reduce((mask, [button, bit]) =>
      sample.pads.some(pad => pad.buttons[button]) ? mask | (1 << bit) : mask, 0);
    if (directions) {
      m.setInputFn?.(directions);
      return true;
    }
    if (modernActive(runtime) && runtime.bindings) {
      const pressed = readFunctionMask(sample, runtime.bindings);
      m.setInputFn?.(pressed.dpad | (Number(pressed.menu.confirm) << SNES_BUTTON_BITS.A)
        | (Number(pressed.menu.cancel) << SNES_BUTTON_BITS.B) | (Number(pressed.pause) << SNES_BUTTON_BITS.Start)
        | (Number(pressed.map) << SNES_BUTTON_BITS.Select));
      runtime.prev = pressed;
      return true;
    }
  }
  return false;
};

const routeInputFrame = (m: InputManager): void => {
  const runtime = schemeRuntime;
  if (runtime.menuSink.open) {
    routeToMenu(m, runtime);
    return;
  }
  if (routeFileOrDeathMenu(m, runtime)) return;
  const bindings = runtime.bindings;
  if (modernActive(runtime) && bindings) routeModern(m, runtime, bindings);
  else routeClassic(m, runtime);
};

export { routeInputFrame };
