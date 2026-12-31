/* @layer renderer-hud @kind hook */
import type { ItemArt } from '../composites/PauseItemSlot';
import { useHudSettingsStore } from '../stores/hud-settings-store';
import { useSecondCartridgeStore } from '../stores/second-cartridge-store';

const useOriginalItemArt = (): ItemArt => {
  const isWanted = useHudSettingsStore((s) => s.originalLook.itemColors);
  const hasCartridge = useSecondCartridgeStore((s) => s.isImported);
  return isWanted && hasCartridge ? 'gba' : 'hud';
};

export { useOriginalItemArt };
