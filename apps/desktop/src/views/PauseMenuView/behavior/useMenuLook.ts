/* @layer renderer-hud @kind hook */
import { useOriginalItemArt } from '../../../hooks/useOriginalItemArt';
import { useHudSettingsStore } from '../../../stores/hud-settings-store';
import { useSecondCartridgeStore } from '../../../stores/second-cartridge-store';
import type { OriginalMenuLook } from '../PauseMenuView.type';

const useMenuLook = (): OriginalMenuLook => {
  const { tightMenu, brackets, bottlesApart } = useHudSettingsStore((s) => s.originalLook);
  const items = useOriginalItemArt();
  const hasCartridge = useSecondCartridgeStore((s) => s.isImported);
  const className = ['pause-grid', tightMenu && 'pause-grid--tight', bottlesApart && 'pause-grid--apart'].filter(Boolean).join(' ');

  return { className, brackets, isWide: bottlesApart, letters: tightMenu && hasCartridge ? 'gba' : 'font', items };
};

export { useMenuLook };
