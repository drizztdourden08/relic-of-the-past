/* @layer renderer-hud @kind hook */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { PromptButton } from '@rotp/game-data';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { useInputVersion } from '@app/hooks/useInputVersion';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { snesButtonGlyph } from '../../../input/snes-button-glyph';
import type { ButtonGlyph } from '../../../input/snes-button-glyph';
import { SNES_OF } from '../DialogView.constants';

const useButtonGlyphs = () => {
  const t = useT();
  const fedButtons = useFedCoreStore((s) => s.fed?.buttons);
  const version = useInputVersion(fedButtons === undefined);

  const glyphsFor = useCallback((buttons: PromptButton[]): ButtonGlyph[] => {
    if (fedButtons) return buttons.map((button) => snesButtonGlyph({ mappings: fedButtons }, SNES_OF[button], [], t));
    const manager = getInputManager();
    const profile = manager.getProfile();
    const devices = manager.getDevices();
    return buttons.map((button) => snesButtonGlyph(profile, SNES_OF[button], devices, t));
  }, [fedButtons, version, t]);

  return { glyphsFor };
};

export { useButtonGlyphs };
