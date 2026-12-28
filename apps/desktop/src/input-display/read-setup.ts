/* @layer renderer-lib @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';
import { functionBindings } from '@app/input/function-bindings';
import type { InputManager } from '@app/input/input-manager/input-manager';
import { withTouchDevice } from '@app/input/touch-pad/with-touch-device';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { extraVerbsShown } from '@app/views/ProfileHub/sub-components/controls-settings/extra-verbs-shown';
import { displayPadOf } from './display-pad-of';
import type { DisplaySetup } from './input-display.type';

const readSetup = (manager: InputManager): DisplaySetup => {
  const { scheme, bindings, assignments } = useControlSchemeStore.getState();
  const { layout } = useHudLayoutStore.getState();
  const { keyboard, gamepadKeys } = manager.allowed;
  return {
    pads: withTouchDevice(manager.hidDeviceCache).filter(({ status }) => status === 'ready').map(displayPadOf),
    mapping: {
      scheme,
      profile: manager.getProfile(),
      devices: manager.getDevices(),
      bindings,
      assignments,
      others: functionBindings(manager.getFunctionMappings()),
      extraVerbs: extraVerbsShown({ layout, vanillaSafe: liveSettingsNow()?.vanillaSafe === true }),
      allowed: { keyboard, pads: [...gamepadKeys] },
    },
  };
};

export { readSetup };
