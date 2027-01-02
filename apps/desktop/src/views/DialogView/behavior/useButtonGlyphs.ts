/* @layer renderer-hud @kind hook */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { PromptButton } from '@rotp/game-data';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { useInputVersion } from '@app/hooks/useInputVersion';
import { gameButtonMappings } from '@app/input/game-buttons';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { snesButtonGlyph } from '../../../input/snes-button-glyph';
import type { ButtonGlyph } from '../../../input/snes-button-glyph';
import { SNES_OF } from '../DialogView.constants';

const useButtonGlyphs = () => {
  const t = useT();
  const fedButtons = useFedCoreStore((s) => s.fed?.buttons);
  const version = useInputVersion(fedButtons === undefined);
  const bindings = useControlSchemeStore((s) => s.bindings);
  const assignments = useControlSchemeStore((s) => s.assignments);
  const scheme = useControlSchemeStore((s) => s.scheme);

  const glyphsFor = useCallback((buttons: PromptButton[]): ButtonGlyph[] => {
    if (fedButtons) return buttons.map((button) => snesButtonGlyph({ mappings: fedButtons }, SNES_OF[button], [], t));
    const manager = getInputManager();
    const profile = { mappings: gameButtonMappings(manager.getProfile()) };
    const devices = manager.getDevices();
    return buttons.map((button) => snesButtonGlyph(profile, SNES_OF[button], devices, t));
  }, [fedButtons, version, t, scheme, bindings, assignments]);

  return { glyphsFor };
};

export { useButtonGlyphs };
