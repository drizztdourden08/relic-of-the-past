/* @layer renderer-hud @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { PromptButton } from '@rotp/game-data';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { snesButtonGlyph } from '../../../input/snes-button-glyph';
import type { ButtonGlyph } from '../../../input/snes-button-glyph';
import { SNES_OF } from '../DialogView.constants';

const useButtonGlyphs = () => {
  const t = useT();
  const [version, setVersion] = useState(0);
  const fedButtons = useFedCoreStore((s) => s.fed?.buttons);
  const isFed = fedButtons !== undefined;

  useEffect(() => {
    if (isFed) return undefined;
    const manager = getInputManager();
    const bump = (): void => setVersion((v) => v + 1);
    const offProfile = manager.onActiveProfileChange(bump);
    const offDevices = manager.onDeviceChange(bump);
    return () => { offProfile(); offDevices(); };
  }, [isFed]);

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
