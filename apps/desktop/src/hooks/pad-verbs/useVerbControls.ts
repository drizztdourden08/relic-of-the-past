/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { connectedGamepadKeys } from '@app/input/input-manager/connected-gamepad-keys';
import { verbControl } from '@app/input/pad-verbs';
import type { PadVerb, VerbControl } from '@app/input/pad-verbs';
import { isMobileHost } from '@app/platform/is-mobile-host';
import { useInputVersion } from '../useInputVersion';

const useVerbControls = (verbs: readonly PadVerb[]): VerbControl[] => {
  const version = useInputVersion();

  return useMemo(() => {
    const manager = getInputManager();
    if (isMobileHost() && connectedGamepadKeys(manager).size === 0) return [];
    const controls = verbs.map((verb) => verbControl(manager, verb));
    return controls.every((control) => control !== null) ? controls : [];
  }, [verbs, version]);
};

export { useVerbControls };
